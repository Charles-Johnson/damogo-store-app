<?php
/**
 *  CRUD regarding product template for store.
 *  User : Charlie
 *  Date : 2018-10-25
 */

logger(3,"Entered");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr;

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->param)?$request_obj->param:[];

    $store_information = get_store_id_n_user_id($parmas->session_token);
    $params["store_user_id"] = $store_information["store_user_id"];
    $params["store_id"] = $store_information["store_id"];

    switch($route){
        case 'get_product':
            get_product($params,$dataConn);
            break;
        case 'create_product':
            create_product($params,$dataConn);
            break;
        case 'update_product':
            update_product($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response));
    }
}

/**
 * Retrieve product template by store_id
 * @param $params
 * @param PDO $dataConn
 */
function get_product($params, PDO $dataConn)
{
    logger(3,"get_product:".json_encode($params));
   //Parameter setting
    $store_id = $params->store_id;
    $result_response = new ResultResponse();

    //query
    $sql = "SELECT product_id,store_id,product_type,product_name, original_price, sale_price, discount, unit,
                    pickup_start_time, pickup_end_time, image_path, active_status 
              FROM store_product
            WHERE store_id=:store_id
            ";
    // LIMIT 5 , 100;
    // order by product_id
    //bind parameter
    logger(5,"store_id:".$store_id);
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(':store_id', $store_id);
    $rows = [];
    $exectue_result = $stmt->execute();
      $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
      $result_response->setSuccessfulSelect($rows);
    echo(json_encode($result_response));
}


function create_product($params,PDO $dataConn)
{
    logger(3,"create_product");
    $result_response = new ResultResponse();

    $product_name = $params->product_name;
    $store_user_id = $params->store_user_id;
    $store_id = $params->store_id;
    $product_unit = $params->product_unit;
    $original_price = $params->original_price;
    $sale_price = $params->sale_price;
    $discount = $params->discount;
    $pickup_start_time = $params->pickup_start_time;
    $pickup_end_time = $params->pickup_end_time;
    $product_type = $params->product_type;

    // prepare and bin
    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    $dataConn->beginTransaction();
    try {
        $sql_product = '
                      INSERT INTO store_product
                      ( `store_id`,
                        `product_name`,
                        `product_type`,
                        `unit`,
                        `original_price`,
                        `sale_price`,
                        `discount`,
                        `pickup_start_time`,
                        `pickup_end_time`,
                        `created_user`,
                        `created_time`,
                        `active_status`
                        )
                        VALUES (
                        :store_id,
                        :product_name,
                        :product_type,
                        :unit,
                        :original_price,
                        :sale_price,
                        :discount,
                        :pickup_start_time,
                        :pickup_end_time,
                        :created_user,
                        now(),
                       1 
                        )';

        // Binding Params
        $stmt = $dataConn->prepare($sql_product);
        $stmt->bindParam(':store_id', $store_id, PDO::PARAM_INT);
        $stmt->bindParam(':product_name', $product_name, PDO::PARAM_STR);
        $stmt->bindParam(':product_type', $product_type);
        $stmt->bindParam(':unit', $product_unit, PDO::PARAM_INT);
        $stmt->bindParam(':original_price', $original_price, PDO::PARAM_INT);
        $stmt->bindParam(':sale_price', $sale_price, PDO::PARAM_INT);
        $stmt->bindParam(':discount', $discount, PDO::PARAM_INT);
        $stmt->bindParam(':pickup_start_time', $pickup_start_time, PDO::PARAM_STR);
        $stmt->bindParam(':pickup_end_time', $pickup_end_time, PDO::PARAM_STR);
//      $stmt->bindParam(':image_path',$product_name,PDO::PARAM_STR);
// // image_path is not defined yet TODO : how to upload image should be resolved
        $stmt->bindParam(':created_user', $store_user_id, PDO::PARAM_INT);
        $stmt->execute();
        $rowInserted = $stmt->rowCount();
        $dataConn->commit();
        $result_response->setSuccessful();

    }catch(Exception $ex){
        $result_response->setError("while inserting,".$ex->getMessage());
    }
    echo(json_encode($result_response));
}

/**
 * Update prodct by product_id
 * @param $params
 * @param PDO $dataConn
 */
function update_product($params,PDO $dataConn ){
     logger(3,"update_product");
    $result_response = new ResultResponse();

    $product_name = $params->product_name;
    $store_user_id = $params->store_user_id;
    $store_id = $params->store_id;
    $product_unit = $params->product_unit;
    $original_price = $params->original_price;
    $sale_price = $params->sale_price;
    $discount = $params->discount;
    $pickup_start_time = $params->pickup_start_time;
    $pickup_end_time = $params->pickup_end_time;
    //$product_type = $params->product_type;
    $product_id = $params->product_id;

    // prepare and bin
    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    /*
     *
                product_type = :product_type
                  , product_name = :product_name
                  , original_price = :original_price
                  , sale_price = :sale_price
                  , discount = :discount
                  , unit = :unit
                  , pickup_start_time = :pickup_start_time
                  , pickup_end_time = :pickup_end_time
                  , image_path = :image_path
     */
    $dataConn->beginTransaction();
    try {
        $sql="";
        $sql = "update store_product
                set 
                product_name = :product_name
                  , original_price = :original_price
                  , sale_price = :sale_price
                  , discount = :discount
                  , unit = :unit
                  , pickup_start_time = :pickup_start_time
                  , pickup_end_time = :pickup_end_time
                  , image_path = :image_path
                where product_id = :product_id;";
        $stmt = $dataConn->prepare($sql);

        logger(5,json_encode($params));
        logger(5, "product_id : ".$product_id);
     //   $stmt->bindParam(':product_type', $product_type);
        $stmt->bindParam(':product_name', $product_name, PDO::PARAM_STR);
        $stmt->bindParam(':original_price', $original_price, PDO::PARAM_INT);
        $stmt->bindParam(':sale_price', $sale_price, PDO::PARAM_INT);
        $stmt->bindParam(':discount', $discount, PDO::PARAM_INT);
        $stmt->bindParam(':unit', $product_unit, PDO::PARAM_INT);
        $stmt->bindParam(':pickup_start_time', $pickup_start_time, PDO::PARAM_STR);
        $stmt->bindParam(':pickup_end_time', $pickup_end_time, PDO::PARAM_STR);
        $stmt->bindParam(':image_path', $image_path, PDO::PARAM_STR);
        $stmt->bindParam(':product_id', $product_id, PDO::PARAM_INT);

        $stmt->execute();
        $row_updated = $stmt->rowCount();
        logger(5,"row updated : ".$row_updated);
        logger(5, "stmt :\n ".$stmt->queryString);
        $dataConn->commit();
        $result_response->setSuccessful("Successful");

    }catch(Exception $ex){
       $dataConn->rollBack();
       $result_response->setError("DB ERROR");
       $result_response->setMessage("Unsuccessful Update".$ex->getMessage());

        logger(5,$ex->getMessage());
       logger(5,$ex->getTraceAsString());
    }

    echo(json_encode($result_response));
}
?>
