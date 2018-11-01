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
    $params = isset($request_obj->param)?$request_obj->param:[];
    $params->filters = isset($request_obj->filters)?$request_obj->filters:"";
//    $params["store_user_id"] = $store_information["store_user_id"];
//    $params["store_id"] = $store_information["store_id"];

    $result_response = new ResultResponse();

    switch($route){
        case 'get_offer':
            get_offer($params,$dataConn);
            break;
        case 'create_offer':
            create_offer($params,$dataConn);
            break;
        case 'get_sum_sold_item':
            get_sum_sold_item($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response));
    }
}


function get_offer($params, PDO $dataConn){

    logger(3,"get_offer");

    $store_id = !empty($params->store_id)?$params->store_id:'';
    $offer_date = !empty($params->offer_date)?$params->offer_date:'';
    $filters = !empty($params->filters)?$params->filters:[]; // will contain {U: unsold, S: sold, P: picked}
    logger(5,"filters : ".json_encode($filters));

    //TODO:  validate inputs
    $result_response = new ResultResponse();

    $sql = "SELECT SP.PRODUCT_ID AS product_id,
                      SP.STORE_ID as store_id,
                      SP.PRODUCT_NAME as product_name,
                      SP.PRODUCT_TYPE as product_type,
                      SO.OFFER_ID as offer_id,
                      SO.OFFER_STATE as offer_state
                    FROM STORE_OFFER AS  SO
                    RIGHT JOIN STORE_PRODUCT AS SP
                ON SO.PRODUCT_ID= SP.PRODUCT_ID
                WHERE 1=1
                AND sp.store_id = :store_id
                AND DATE(SO.created_time) = :offer_date
                ";
    $sql_show_option ="";
    if(count($filters)>0){
        $sql_show_option = $sql_show_option." AND ( 1<>1 ";
        $filters = array_map(function ($value){return strtoupper($value);},$filters ); // convert to Uppeercase in array string.
        if(in_array("U", $filters) > 0) $sql_show_option=$sql_show_option."OR offer_state is null ";
        if(in_array("P", $filters) > 0 ) $sql_show_option=$sql_show_option."OR offer_state = 'P' ";
        if(in_array("S", $filters) > 0 ) $sql_show_option=$sql_show_option."OR offer_state ='S' ";
        $sql_show_option = $sql_show_option.")";
    }
    $sql = $sql.$sql_show_option;
    //bind parameter

    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(':store_id',$store_id);
    $stmt->bindParam(':offer_date',$offer_date);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $newResults =[];
    foreach ($rows as $row){
        $rowData =[];
        $rowData['product_id'] = $row['product_id'];
        $rowData['store_id'] = $row['store_id'];
        $rowData['product_name'] = $row['product_name'];
        $rowData['offer_id'] = $row['offer_id'];
        $rowData['offer_state']=$row['offer_state'];
        $newResults['result'][] = $rowData;
    }
    $result_response->setSuccessful("Successful");
    $result_response->setData($newResults);
    echo(json_encode($result_response));
}

function create_offer($params, PDO $dataConn)
{

    logger(3,"create_offer");

    $result_response = new ResultResponse();

    // param setting
    $created_user = $params->store_user_id;
    $product_id = $params->product_id;
    // offer_quantity should be at least one.
    $offer_quantity = $params->offer_quantity;
    // prepare and bin
    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    $sql = '
          INSERT INTO store_offer
          (
            `product_id`,
            `created_user`,
            `created_time`,
            `active_status`
            )
            VALUES' ;
    $values =[];
    for($index=0;$index<$offer_quantity;$index++)
    {
       $sql = $sql."(?,?,NOW(),1)," ;
       $values[] = $product_id;
       $values[] = $created_user;
    }
    $sql = substr($sql,0,-1);
logger(5,$sql);
    $dataConn->beginTransaction();
    try {

        // Binding Params
        $stmt = $dataConn->prepare($sql);
        $stmt->execute($values);

        if ($stmt->rowCount() > 0) {
            $result_response->setSuccessful("sucessfull");
        }
        $dataConn->commit();
        $stmt = null;

    } catch (Exception $ex) {
        $dataConn->rollBack();
        $result_response->setError($ex->getMessage());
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
   $response_result = new ResultResponse();

    // sql
    $sql =
                  "SELECT count(*) as total_sold
                    from store_offer as SO
                    left join store_product sp
                    on SO.product_id = sp.product_id
                    WHERE 1=1
                    AND store_id = :store_id 
                    AND (offer_state='S' OR offer_state='P') 
                    AND DATE(SO.created_time) = CURDATE()";
    logger(5,"sql:\n".$sql);
    logger(5,"store_id".$store_id);
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(":store_id",$store_id);

    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    logger(5,"row:".json_encode($row));
    $response_result->setSuccessful();
    $response_result->setData($row);
    echo(json_encode($response_result));
}
