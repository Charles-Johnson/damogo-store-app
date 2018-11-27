<?php
/**
 *  Related store profile will be handled. .
 * User: charlie
 * Date: 2018-10-30
 * Time: 오후 10:24
 */

logger(3,"store_profile.php");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr;

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->param)?$request_obj->param:[];

    $store_information = get_store_id_n_user_id($params->session_token,$dataConn);
    $params["store_user_id"] = $store_information["store_user_id"];
    $params["store_id"] = $store_information["store_id"];

    $result_response = new ResultResponse();

    switch($route){
        case 'update_store_profile':
            update_store_profile($params,$dataConn);
            break;
        case 'get_store_profile':
            get_store_profile($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response));
    }
}

function get_store_profile($params, PDO $dataConn)
{
    logger(3, "get_store_profile");
    $store_id = $params->store_id;
    //sql
    $sql = "
               SELECT store_name,
                   owner_name,
                   postal_address,
                   lat,
                   alt,
                   phone_num,
                   homepage,
                   open_hours,
                   open_days,
                   store_image_path,
                   store_id,
                   store_user_id
                 FROM store
                WHERE store_id = :store_id;
               ";
    //binding param
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(':store_id',$store_id);

    $stmt->execute();

    // get result
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    //result format message
    $result_response = new ResultResponse();
    $result_response->setSuccessful();
    $result_response->setData($row);

    // return message
    echo(json_encode($result_response));

}



function update_store_profile($params, PDO $dataConn)
{
    logger(3,"update_store_profile");

    $result_response = new ResultResponse();

    $owner_name = $params->owner_name;
    $store_name = $params->store_name;
    $postal_address = $params->postal_address;
    $phone_number = $params->phone_number;
    $homepage = $params->homepage;
    $open_hours = $params->open_hours;
    $open_days = $params->open_days;
    $store_user_id = $params->store_user_id;
    $store_id = $params->store_id;

    $dataConn->beginTransaction();
    try{
        $sql ='
        UPDATE STORE
        SET 
         store_name = :store_name,
         owner_name =:owner_name,
         postal_address = :postal_address,
         phone_num =:phone_number,
         open_days = :open_days,
         open_hours =:open_hours,
         store_user_id=:store_user_id,
         homepage =:homepage
        WHERE 1=1 
         AND store_id=:store_id ';

        // Binding Params
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':owner_name',$owner_name);
        $stmt->bindParam(':store_name',$store_name);
        $stmt->bindParam(':postal_address',$postal_address);
        $stmt->bindParam(':phone_number',$phone_number);
        $stmt->bindParam(':homepage',$homepage);
        $stmt->bindParam(':open_hours',$open_hours);
        $stmt->bindParam(':open_days',$open_days);
        $stmt->bindParam(':store_user_id',$store_user_id);
        $stmt->bindParam(':store_id',$store_id);

        $stmt->execute();

        $dataConn->commit();

        if($stmt->rowCount()>0){
            $result_response->setSuccessful();
        }
        $stmt = null;

    }catch(Exception $ex){
        $dataConn->rollBack();
        $result_response->setError($stmt->errorCode());
    }
    echo(json_encode($result_response));
}

?>