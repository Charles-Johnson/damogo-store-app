<?php
    $input = "";

require('apidb.php');  // Get db connection.
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    file_put_contents("apistuff.log", $inputStr.PHP_EOL, FILE_APPEND);  // Logging input to external file.

    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.

    if (isset($jsonObj)) {  // Was object created?
        if( isset($jsonObj->route)){// does the route exist
           if($jsonObj->route === "create_offer"){
               $params = $jsonObj->param;

               // prepare data
              //TODO: validate value before inserting into database
              //TODO: Database schema table reconfigure for this product .

               $created_user = $params->store_user_id;
               $product_id = $params->product_id;
               $offer_quantity = $params->offer_quantity;
               // prepare and bin
               // Start transaction
               // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
               $dataConn->beginTransaction();
                try{
                    $sql ='
                      INSERT INTO store_offer
                      (
                        `product_id`,
                        `created_user`,
                        `created_time`
                        )
                        VALUES (
                        :product_id,
                        :created_user,
                        now() 
                        )';

                    // Binding Params
                    $stmt = $dataConn->prepare($sql);
                    $stmt->bindParam(':product_id',$product_id);
                    $stmt->bindParam(':created_user',$created_user);
                    $rows = (int)(empty($offer_quantity)?0:$offer_quantity);
                    for( $index = 0; $index< $rows; $index++){
                        $stmt->execute();
                    }
                   $thisObj = [];
                   if($stmt->rowCount()>0){
                       $thisObj["status"]="OK";
                       $thisObj["message"]="successful";
                       echo(json_encode($thisObj));
                   }
                   $dataConn->commit();
                   $stmt = null;

                }catch(Exception $ex){
                    $dataConn->rollBack();
                    $thisObj = [];
                    $thisObj["status"]="ERROR";
                    $thisObj["message"]=$stmt->errorCode()."<br>".$stmt->errorInfo();
                   echo(json_encode($thisObj));
                }
           }else if($jsonObj->route === 'get_offers'){
               // move param to params
               $params = $jsonObj->param;

               // prepare data
              //TODO: validate value before inserting into database
              //TODO: Database schema table reconfigure for this product .

               $store_id = $params->store_id;
               $offer_date = $params->offer_date;
               $show_sold = $params->show_sold;
               $show_pickup = $params->show_pickup;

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
              if($show_sold ==='1'&& $show_pickup==='1') $sql_show_option ="AND offer_state in (`P`,`S`)";
              else if ($show_sold ==='1'){
                  $sql_show_option ="AND offer_state = `S`";
              }else if ($show_pickup ==='1'){
                  $sql_show_option ="AND offer_state  ='P'";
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
               $newResults['status']="OK";
               $newResults['message'] ="successful";

               echo(json_encode($newResults));
           }else if($jsonObj->route === "get_sum_sold_item"){
               // params
               $params = $jsonObj->param;
               // variable settings
               $store_id = $params->store_id;
               // sql
               $sql =
                  "SELECT count(*) as total_sold
                    from store_offer as SO
                    left join store_product sp
                    on SO.product_id = sp.product_id
                    WHERE 1=1
                    AND store_id = :store_id 
                    AND offer_state='S' /*sold but not pickedup */
                    AND DATE(SO.created_time) = CURDATE() ";
               // bind parameter
               $stmt = $dataConn->prepare($sql);
               $stmt->bindParam(":store_id", $store_id);
               $stmt->execute();

               // get result
               $row = $stmt->fetch(PDO::FETCH_ASSOC);
               $newResults["status"] = "OK";
               $newResults["message"]= "successful";
               $newResults["result"]=$row;
               // return message
               echo(json_encode($newResults));
           }
        }
    }

?>