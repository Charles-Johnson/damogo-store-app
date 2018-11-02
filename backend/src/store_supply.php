<?php
/**
 *  Related store profile will be handled. .
 * User: charlie
 * Date: 2018-10-30
 * Time: 오후 10:24
 */

logger(3,"store_supply.php");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr;

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->param)?$request_obj->param:[];

//    $store_information = get_store_id_n_user_id($params->session_token,$dataConn);
//    $params["store_user_id"] = $store_information["store_user_id"];
//    $params["store_id"] = $store_information["store_id"];

    $result_response = new ResultResponse();

    switch($route){
        case 'create_supply_reorder':
            create_supply_reorder($params,$dataConn);
            break;
        case 'get_supply_list':
            get_supply_list($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response));
    }
}

/**
 * Insert a new supply order
 * @param $params
 * @param PDO $dataConn
 */
function create_supply_reorder($params, PDO $dataConn)
{
    logger(3, "create_supply_reorder");
    $result_response = new ResultResponse();

    $store_id = isset($params->store_id)?$params->store_id:"";
    $store_user_id= isset($params->store_user_id)?$params->store_user_id:"";
    $supply_orders = isset($params->supply_orders)?$params->supply_orders:[];

    // Building Query for insert start
    if(empty($supply_orders))
    {
        $result_response->setError("No supply is entered");
        echo(json_encode($result_response));
        return;
    }

    $sql = 'INSERT INTO store_supply_order 
          (store_id, store_user_id,supply_product_id, quantity,created_time) values ';
    $values = [];
    foreach($supply_orders as $row){
        $sql = $sql."( ?,?, ?,?, NOW() ),";
        $values[] = $store_id;
        $values[] = $store_user_id;
        $values[] = $row->supply_product_id;
        $values[] = $row->quantity;
    }
    $sql = substr($sql,0,-1);

    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    $dataConn->beginTransaction();
    try{
        // Binding Params
        $stmt = $dataConn->prepare($sql);

        $stmt->execute($values);

        $dataConn->commit();
        $result_response->setSuccessful() ;
        $stmt = null;

    }catch(Exception $ex){
        $dataConn->rollBack();
        $result_response->setError("Error While Inserting");
        logger(1,$ex->getMessage());
    }
    echo(json_encode($result_response));
}


/**
 *  Get supply list with store id and order date
 * @param $params
 * @param PDO $dataConn
 */
function get_supply_list($params, PDO $dataConn)
{
    logger(3,"get_supply_list");

    $result_response = new ResultResponse();
    // set parameter;
    $store_id = isset($params->store_id)?$params->store_id:"";
    $order_date = isset($params->order_date)?$params->order_date:"";

    //validation
    if(validate_date_format($order_date) === false) {
        $result_response->setError("Wrong Format");
        echo(json_encode($result_response)) ;
        return;
    }

    logger(5,"Order date[".validate_date_format($order_date)."]");


    // query
    $sql = "
               SELECT ssp.name as supply_name,sso.supply_order_id, sso.supply_product_id, sso.quantity,sso.created_time
                 FROM store_supply_product as ssp, store_supply_order as sso
                WHERE ssp.supply_product_id = sso.supply_product_id
                and sso.store_id = :store_id
                and date(sso.created_time) = :order_date /* format of YYYY-MM-DD */
               ";
    //bind
    try{
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':store_id',$store_id);
        $stmt->bindParam(':order_date',$order_date);
        //execute
        $stmt->execute();

        //get result
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        //result format message
        if(count($rows)>0) {
            $result_response->setSuccessful($stmt->errorCode());
            $result_response->setData($rows);
        }else{
            $result_response->setSuccessful("No Data Returned");
        }
               // return message
    }catch(PDOException $ex){
        logger(1,$ex->getMessage());
        $result_response->setError($ex->getMessage());
    }

    echo(json_encode($result_response));
}

?>