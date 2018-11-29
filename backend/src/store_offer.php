<?php
/**
 * CRUD regaring offer.
 * User: charlie
 * Date: 2018-10-28
 * Time: 오후 9:44
 */
logger(3,"store_offer.php");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr;

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->params)?$request_obj->params:[];
    logger(5,"is params".json_encode($params));
    logger(5,"is set filters:".isset($request_obj->filters));
//    if(isset($request_obj->filters)) logger(5,"filters true");
//    else logger(5,"filters not true");
//    $params->filters = isset($request_obj->filters)?$request_obj->filters: [];
//    $params["store_user_id"] = $store_information["store_user_id"];
//    $params["store_id"] = $store_information["store_id"];

    $result_response = new ResultResponse();

    switch($route){
        case 'get_offers':
            get_offers($params,$dataConn);
            break;
        case 'create_offer':
            create_offer($params,$dataConn);
            break;
        case 'get_sum_sold_item':
            get_sum_sold_item($params,$dataConn);
            break;
        case 'cancel_today_offer':
            break;
        default :
            echo(json_encode($result_response));
    }
}


function get_offers($params, PDO $dataConn){

    logger(3,"get_offers");

    $store_id = isset($params->store_id)?$params->store_id:'';
    $offer_date = isset($params->offer_date)?$params->offer_date:'';
    $filters = isset($params->filters)?$params->filters:[]; // will contain {U: unsold, S: sold, P: picked}
    $is_valid_param =  true;
    $is_valid_param = $is_valid_param&& filter_var($store_id,FILTER_VALIDATE_INT);
    $is_valid_param = $is_valid_param && validate_date_format($offer_date);
    $result_response = new ResultResponse();

    $sql1 = "
WITH offer_sum AS (
SELECT count(offer_id) AS num_offers , product_id, offer_state, created_date
FROM store_offer
GROUP BY product_id, offer_state,created_date
)
SELECT sp.store_id AS store_id,
       sp.product_id AS product_id,
       sp.product_name AS product_name,
       sp.image_path,
       case when so.offer_state IS NULL THEN 'U'
            ELSE so.offer_state END AS offer_state,
  so.created_date,
  so.num_offers
FROM store_product AS sp
  INNER JOIN offer_sum AS so
    ON so.product_id= sp.product_id
WHERE 1=1
  AND so.created_date = :offer_date
  AND store_id = :store_id
                ";
    $sql ="
      WITH `sum_order` AS (
        SELECT COUNT(a.offer_id) AS `total_qty`,
         a.product_id,
         b.customer_order_id,
         b.customer_user_id,
          a.offer_state,
         a.created_date as offer_date
        FROM store_offer a
        LEFT JOIN customer_order b
        ON b.customer_order_id = a.customer_order_id
        WHERE 1=1
        GROUP BY a.product_id, b.customer_order_id, a.offer_state,b.customer_user_id,a.created_date
        )
     SELECT d.customer_order_id ,
          c.product_type,
          c.product_name,
          c.original_price,
          c.sale_price,
          c.discount,
          c.product_unit,
          c.pickup_start_time,
          c.pickup_end_time,
          c.image_path,
          d.product_id,
         CASE WHEN d.offer_state is null THEN \"UNSOLD\" ELSE d.offer_state END AS `offer_state`,
          d.total_qty,
          e.name as `customer_name`,
          e.phone as `customer_phone`,
          d.offer_date as `offer_date`
      FROM store_product c
     INNER JOIN `sum_order` AS d
        ON c.product_id = d.product_id
     LEFT JOIN customer_user e
        ON  d.customer_user_id = e.customer_user_id
     WHERE 1=1
       AND c.store_id = :store_id 
       AND d.offer_date = :offer_date
    ";
    $sql_show_option ="";
    if(count($filters)>0){
        $sql_show_option = $sql_show_option." AND ( 1<>1 ";
        $filters = array_map(function ($value){return strtoupper($value);},$filters ); // convert to Uppeercase in array string.
        if(in_array("UNSOLD", $filters) > 0) $sql_show_option=$sql_show_option."OR offer_state is null ";
        if(in_array("PICK", $filters) > 0 ) $sql_show_option=$sql_show_option."OR offer_state = 'PICK`' ";
        if(in_array("SOLD", $filters) > 0 ) $sql_show_option=$sql_show_option."OR offer_state ='SOLD' ";
        $sql_show_option = $sql_show_option.")";
    }
    $sql = $sql.$sql_show_option;
    //bind parameter
    try{
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':store_id',$store_id );
        $stmt->bindParam(':offer_date',$offer_date);
        $stmt->execute();
        $rows = [];
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if(is_array($rows) && count($rows) > 0){
            $result_response->setSuccessful();
            $result_response->setData($rows);
        }else{
            $result_response->setNoAvailable();
        }
    }catch(Exception $ex){
        $result_response->setError("ERROR while retrieving data");
        logger(1, $ex->getMessage());
    }
    echo(json_encode($result_response));
}

/**
 * Insert multiple offers into store_offer table
 * @param $params
 * @param PDO $dataConn
 */
function create_offer($params, PDO $dataConn)
{

    logger(3,"create_offer");

    $result_response = new ResultResponse();

    // param setting
    $created_user = isset($params->store_user_id)?$params->store_user_id:"";
    $product_id = isset($params->product_id)?$params->product_id:"";
    $offer_quantity = isset($params->offer_quantity)?$params->offer_quantity:"";
    // prepare and bin
    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    $sql = '
          INSERT INTO store_offer
          (
            `product_id`,
            `created_user`,
            `created_date`,
            `active_status`
            )
            VALUES ' ;
    $values =[];
    for($index=0;$index<$offer_quantity;$index++)
    {
       $sql = $sql."(?,?,NOW(),1)," ;
       $values[] = $product_id;
       $values[] = $created_user;
    }
    $sql = substr($sql,0,-1);
    $dataConn->beginTransaction();
    try {

        // Binding Params
        $stmt = $dataConn->prepare($sql);
        $stmt->execute($values);

        if ($stmt->rowCount() > 0) {
            $result_response->setSuccessful();
        }
        $dataConn->commit();
        $stmt = null;

    } catch (Exception $ex) {
        $dataConn->rollBack();
        $result_response->setError("Error in SQL ");
    }
    echo(json_encode($result_response));
}

/**
 * Return the total sum of sold offer in the current date
 * @param $params
 * @param PDO $dataConn
 */
function get_sum_sold_item($params, PDO $dataConn){
   // variable setting
   //TODO : retrieving store_id , store_user_id from session_token
   $store_id = $params->store_id;
   $result_response = new ResultResponse();

    // sql
    $sql =
                  "SELECT count(*) as total_sold
                    from store_offer as SO
                    left join store_product sp
                    on SO.product_id = sp.product_id
                    WHERE 1=1
                    AND store_id = :store_id 
                    AND (offer_state='S' OR offer_state='P') 
                    AND (SO.created_date) = CURDATE()";


    try{
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(":store_id",$store_id);

        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        logger(5,"row:".json_encode($row));
        $result_response->setSuccessful();
        $result_response->setData($row);

    }catch(Exception $ex){
        $result_response->setError("ERROR while retrieving data");
        logger(1, $ex->getMessage());
    }
    echo(json_encode($result_response));
}

function cancel_offer($params, PDO $dataConn){

    $store_id = $params->store_id;
    $offer_date = $params->offer_date;

    // TODO : validate param

    $result_response = new ResultResponse();

    // sql
    $sql = "
        update store_offer a
          inner join store_product b
            on a.product_id = b.product_id
          set a.active_status =1
        where b.store_id = :store_id
        and a.created_date = :offer_date";
    $dataConn->beginTransaction();
    try{
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(":store_id",$store_id);
        $stmt->bindParam(":offer_date",$offer_date);

        $stmt->execute();

        $dataConn->commit();

        $result_response->setSuccessful();

    }catch(Exception $ex){
        $result_response->setError("ERROR while update data");
        $dataConn->rollBack();
        logger(1, $ex->getMessage());
    }
    echo(json_encode($result_response));
}
