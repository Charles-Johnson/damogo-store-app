<?php
/**
 * CRUD regaring offer.
 * User: charlie
 * Date: 2018-10-28
 * Time: 오후 9:44
 */
logger(3,"Entered");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr;

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->param)?$request_obj->param:[];
    $result_response = new ResultResponse();

    switch($route){
        case 'get_offer':
            get_offer($params,$dataConn);
            break;
        case 'create_offer':
            create_offer($params,$dataConn);
            break;
        case 'update_offer':
            update_offer($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response));
    }
}


function get_offer($params, PDO $dataConn){

    $store_id = !empty($params->store_id)?$params->store_id:'';
    $offer_date = !empty($params->offer_date)?$params->offer_date:'';
    $filters = !empty($params->filters)?$params->filters:''; // will contain {U: unsold, S: sold, P: picked}

    // validate inputs
    $is_vlaid_input = true;


    $result_reponse = new ResultResponse();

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
                AND ( 1=1 
                ";
    $sql_show_option ="";
    if(isset($filters)){
        $filters = array_map(function ($value){return strtoupper($value);},$filters ); // convert to Uppeercase in array string.
        if(in_array("U", $filters)) $sql_show_option."OR offer_state isnull ";
        if(in_array("P", $filters)) $sql_show_option."OR offer_state = 'P' ";
        if(in_array("S", $filters)) $sql_show_option."OR offer_state ='S' ";
    }
    $sql = $sql.$sql_show_option.")";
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
    $result_reponse->setSuccessful("Successful");
    $result_reponse->setData($newResults);
    echo(json_encode($result_reponse));
}

function create_offer($paras, $dataConn){

}

function update_offer($params, $dataConn){

}
