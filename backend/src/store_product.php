<?php
/**
 *  CRUD regarding product template for store.
 *  User : Charlie
 *  Date : 2018-10-25
 */

logger(3,"store_product");
require_once('ResultResponse.php');

global $SALT, $dataConn, $inputStr, $result_response;
//logger(5,"request obj".json_encode($request_obj));
if(isset($request_obj->route)){
    $route = $request_obj->route;
    if(isset($request_obj->params)){
       $params = $request_obj->params;
       logger(5,"params:".json_encode($params));
    }else{
        $result_response->clearAll();
        $result_response->setStatus("ERR_03");
        $result_response->setMessage("parasm not set");
        echo(json_encode($result_response));
        return;
    }

    switch($route){
        case 'get_products':
            get_products($params,$dataConn);
            break;
        case 'create_product':
            create_product($params,$dataConn);
            break;
        case 'update_product':
            update_product($params,$dataConn);
            break;
        default :
            echo(json_encode($result_response->setError("No Routes ")));
    }
}else{

    $result_response->clearAll();
    $result_response->setStatus("ERR_03");
    $result_response->setMessage("no req obj");
    echo(json_encode($result_response));
    return;
}

/**
 * Return a list of product templates by store id
 * @param $params
 * @param PDO $dataConn
 * @return product_id, product_type,
 */
function get_products($params, PDO $dataConn)
{
    logger(3, "get_products");
    $result_response = new ResultResponse();

   //Parameter setting
    $store_id = isset($params->store_id)?$params->store_id:"";
    $limit = $params->limit??10;
    $page_offset = $params->offset??0;

    //paramter validation

    $sql = "SELECT
                product_id,
                product_type,
                product_name,
                original_price,
                sale_price,
                discount,
                product_unit,
                pickup_start_time,
                pickup_end_time,
                image_path,
                image_uuid
             FROM store_product
            WHERE 1=1 
            AND store_id=:store_id
            AND active = 1
            LIMIT :per_page OFFSET :page_offset; 
            ";

    //bind parameter
    try{
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':store_id', $store_id, PDO::PARAM_INT);
        $stmt->bindParam(':per_page',$limit,PDO::PARAM_INT );
        $stmt->bindParam(':page_offset',$page_offset,PDO::PARAM_INT);
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if(is_array($rows)&& count($rows) >0 ){
            $result_response->setSuccessfulSelect($rows);
        }else{
           $result_response->setNoAvailable();
        }

    }catch(Exception $ex){
        $result_response->setPDOError();
        logger(1, $ex->getMessage());
    }
    echo(json_encode($result_response));
}

/**
 * Will upload a product template information.
 * Assuming front end use FormData of HTML5 to send file over network
 * @param $params
 * @param PDO $dataConn
 */
function create_product($params,PDO $dataConn)
{
    logger(3,"create_product");
    global $result_response;
    $result_response->clearAll();

    $store_id = isset($params->store_id)?$params->store_id:"";
    $store_user_id = isset($params->store_user_id)?$params->store_user_id:"";
    $product_name = isset($params->product_name)?$params->product_name:"";
    $product_unit = isset($params->product_unit)?$params->product_unit:"";
    $original_price = isset($params->original_price)?$params->original_price:"";
    $sale_price = isset($params->sale_price)?$params->sale_price:"";
    $discount = isset($params->discount)?$params->discount:"";
    $pickup_start_time = isset($params->pickup_start_time)?$params->pickup_start_time:"";
    $pickup_end_time = isset($params->pickup_end_time)?$params->pickup_end_time:"";
    $product_type = isset($params->product_type)?$params->product_type:"";

    $image = $_FILES['image'];
    $file_name = uniqid("p".$store_id);
    logger(5,"FileName :: ".$file_name);
    $image_path = get_file_path($image,'product',$store_id,$file_name);

    /**
     * $imapge_path should return image path but if there is exceptional case
     * it will return ResultResponse contianing error message
     * **/
    if(is_object($image_path)&& $image_path instanceof ResultResponse){
        echo(json_encode($image_path));
        return;
    }

   // validation for portion or item
    if(!($product_type === "PORTION" || $product_type === "ITEM")){
       $result_response->setValidationError("Wrong product type: POTION or ITEM ") ;
        echo(json_encode($result_response));
        return;
    }

    // Start transaction
    // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
    $dataConn->beginTransaction();
    try {
        $sql_product = '
          INSERT INTO store_product
          ( `store_id`,
            `product_name`,
            `product_type`,
            `product_unit`,
            `original_price`,
            `sale_price`,
            `discount`,
            `pickup_start_time`,
            `pickup_end_time`,
            `image_path`,
            `image_uuid`,
            `created_user`,
            `created_datetime`
            )
            VALUES (
            :store_id,
            :product_name,
            :product_type,
            :product_unit,
            :original_price,
            :sale_price,
            :discount,
            :pickup_start_time,
            :pickup_end_time,
            :image_path,
            :image_uuid,
            :created_user,
            now()
            )';

        // Binding Params
        $stmt = $dataConn->prepare($sql_product);
        $stmt->bindParam(':store_id', $store_id, PDO::PARAM_INT);
        $stmt->bindParam(':product_name', $product_name, PDO::PARAM_STR);
        $stmt->bindParam(':product_type', $product_type,PDO::PARAM_STR);
        $stmt->bindParam(':product_unit', $product_unit, PDO::PARAM_INT);
        $stmt->bindParam(':original_price', $original_price, PDO::PARAM_INT);
        $stmt->bindParam(':sale_price', $sale_price, PDO::PARAM_INT);
        $stmt->bindParam(':discount', $discount, PDO::PARAM_INT);
        $stmt->bindParam(':pickup_start_time', $pickup_start_time, PDO::PARAM_STR);
        $stmt->bindParam(':pickup_end_time', $pickup_end_time, PDO::PARAM_STR);
        $stmt->bindParam(':image_path',$image_path,PDO::PARAM_STR);
        $stmt->bindParam(':image_uuid',$image_uuid,PDO::PARAM_STR);
        $stmt->bindParam(':created_user', $store_user_id, PDO::PARAM_INT);
        $stmt->execute();
        $rowInserted = $stmt->rowCount();

        $dataConn->commit();

        if($rowInserted>0){
            $result_response->setSuccessful();
        }else{
            $result_response->setSuccessful("No rows inserted");
        }
    }catch(Exception $ex){
        $result_response->setError("while inserting,".$ex->getMessage());
        logger(1,$ex->getMessage());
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

    $product_name = isset($params->product_name)?$params->product_name:"";
    $store_user_id = isset($params->store_user_id)?$params->store_user_id:"";
    $store_id = isset($params->store_id)?$params->store_id:"";
    $product_unit = isset($params->product_unit)?$params->product_unit:"";
    $original_price = isset($params->original_price)?$params->original_price:"";
    $sale_price = isset($params->sale_price)?$params->sale_price:"";
    $discount = isset($params->discount)?$params->discount:"";
    $pickup_start_time = isset($params->pickup_start_time)?$params->pickup_start_time:"";
    $pickup_end_time = isset($params->pickup_end_time)?$params->pickup_end_time:"";
    //$product_type = isset($params->product_type)?$params->product_type:"";
    $product_id = isset($params->product_id)?$params->product_id:"";

    $dataConn->beginTransaction();
    try {
        $sql="";
        $sql = "update store_product
                set 
                product_name = :product_name
                  , original_price = :original_price
                  , sale_price = :sale_price
                  , discount = :discount
                  , product_unit = :product_unit
                  , pickup_start_time = :pickup_start_time
                  , pickup_end_time = :pickup_end_time
                  , image_path = :image_path
                where product_id = :product_id;";
        $stmt = $dataConn->prepare($sql);

        $stmt->bindParam(':product_name', $product_name, PDO::PARAM_STR);
        $stmt->bindParam(':original_price', $original_price, PDO::PARAM_INT);
        $stmt->bindParam(':sale_price', $sale_price, PDO::PARAM_INT);
        $stmt->bindParam(':discount', $discount, PDO::PARAM_INT);
        $stmt->bindParam(':product_unit', $product_unit, PDO::PARAM_INT);
        $stmt->bindParam(':pickup_start_time', $pickup_start_time, PDO::PARAM_STR);
        $stmt->bindParam(':pickup_end_time', $pickup_end_time, PDO::PARAM_STR);
        $stmt->bindParam(':image_path', $image_path, PDO::PARAM_STR);
        $stmt->bindParam(':product_id', $product_id, PDO::PARAM_INT);

        $stmt->execute();
        $dataConn->commit();
        $row_updated = $stmt->rowCount();
        if($row_updated>0){
            $result_response->setSuccessful("Successful");
        }else{
            $result_response->setSuccessful("No Rows Updated");
        }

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
