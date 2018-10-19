<?php
    $input = "";

require('apidb.php');  // Get db connection.
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    file_put_contents("apistuff.log", $inputStr.PHP_EOL, FILE_APPEND);  // Logging input to external file.

    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.

    if (isset($jsonObj)) {  // Was object created?
        if (isset($jsonObj->service)) {  // Does the person property exist in the object?
            if ($jsonObj->service === "getProducts") {
                $sth = $dataConn->prepare("SELECT `first_name`  FROM `store_user`");  // Prepare statement.
                $sth->execute();  // Execute the query statement.
                $rows = $sth->fetchAll(PDO::FETCH_ASSOC);  // Format results into an array.
                // Process all the results from the db.
                $newResults = [];  // Storing into an associative array.
                for($i = 0; $i < count($rows); $i++) {
                    $thisRow = $rows[$i];

                    // $thisObj = new stdClass();
                    $thisObj = [];
                    $thisObj['first_name'] = $thisRow['first_name'];
                    $newResults[] = $thisObj;
                }

                echo (json_encode($newResults));
            }
        }else if( isset($jsonObj->route)){// does the route exist
           if($jsonObj->route === "create_product"){
               $params = $jsonObj->param;

               // prepare data
              //TODO: validate value before inserting into database
              //TODO: Database schema table reconfigure for this product .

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
                try{
                    $sql_product ='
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
                    $stmt_product = $dataConn->prepare($sql_product);
                    $stmt_product->bindParam(':store_id',$store_id,PDO::PARAM_INT);
                    $stmt_product->bindParam(':product_name',$product_name,PDO::PARAM_STR);
                    $stmt_product->bindParam(':product_type',$product_type);
                    $stmt_product->bindParam(':unit',$product_unit,PDO::PARAM_INT);
                    $stmt_product->bindParam(':original_price',$original_price,PDO::PARAM_INT);
                    $stmt_product->bindParam(':sale_price',$sale_price,PDO::PARAM_INT);
                    $stmt_product->bindParam(':discount',$discount,PDO::PARAM_INT);
                    $stmt_product->bindParam(':pickup_start_time',$pickup_start_time,PDO::PARAM_STR);
                    $stmt_product->bindParam(':pickup_end_time',$pickup_end_time,PDO::PARAM_STR);
//                    $stmt_product->bindParam(':image_path',$product_name,PDO::PARAM_STR);
// // image_path is not defined yet TODO : how to upload image should be resolved
                   $stmt_product->bindParam(':created_user',$store_user_id,PDO::PARAM_INT);
                   $stmt_product->execute();
                   $thisObj = [];
                   if($stmt_product->rowCount()>0){
                       $thisObj["status"]="OK";
                       $thisObj["message"]="successful";
                       echo(json_encode($thisObj));
                   }
                   $dataConn->commit();
                   $stmt_product = null;

                }catch(Exception $ex){
                    $dataConn->rollBack();
                    $thisObj = [];
                    $thisObj["status"]="ERROR";
                    $thisObj["message"]=$stmt_product->errorCode()."<br>".$stmt_product->errorInfo();
                   echo(json_encode($thisObj));
                }
           }
        }
    }

?>