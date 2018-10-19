<?php
    $input = "";

require('apidb.php');  // Get db connection.
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    file_put_contents("apistuff.log", $inputStr.PHP_EOL, FILE_APPEND);  // Logging input to external file.

    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.


    if (isset($jsonObj)) {  // Was object created?
        if( isset($jsonObj->route)){// does the route exist
           if($jsonObj-> route=== "get_supply_list" ){
               // set parameter;
               $params = $jsonObj->param;
               $store_id = $params->store_id;
               $display_date = $params->display_date;

               // query
               $sql = "
               SELECT ssp.name as supply_name,sso.supply_order_id, sso.supply_product_id, sso.quantity,sso.created_time 
                 FROM store_supply_product as ssp, store_supply_order as sso
                WHERE ssp.supply_product_id = sso.supply_product_id
                and sso.store_id = :store_id
                and date(sso.created_time) = :display_date /* format of YYYY-MM-DD */
               ";
               //bind
               $stmt = $dataConn->prepare($sql);
               $stmt->bindParam(':store_id',$store_id);
               $stmt->bindParam(':display_date',$display_date);

               //execute
               $stmt->execute();

               //get result
               $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

               //result format message
               if(count($rows)>0) {
                   $newResults =[];
                   $newResults['status'] = 'OK';
                   $newResults['message'] = 'successful';
                   $newResults['result'] = [];
                   $newResults['result']= $rows;
               }else{
                   $newResults =[];
                   $newResults['status'] = 'OK';
                   $newResults['message'] = 'failed to get data no result to return';
               }
               // return message
               echo(json_encode($newResults));
            }
           if($jsonObj->route === "create_supply_reorder"){
               $params = $jsonObj->param;

               // prepare data
              //TODO: validate value before inserting into database
              //TODO: Database schema table reconfigure for this product .
               $store_id = $params->store_id;
               $store_user_id= $params->store_user_id;
               $supply_orders = $params->supply_orders;
               $supply_orders_array =array();
               foreach($supply_orders as $row){
                   $supply_orders_array[] = (array)$row;
               }
               $row_length = count($supply_orders);
               $column_length = count($supply_orders_array[0])+1; // assuming supply_orders has something going in.
               $length = $row_length * $column_length;

                $array_tmp = array();
                for($index = 0; $index < $length;$index++){
                   if( $index % 4 === 3 ){
                       $array_tmp[$index] = "NOW()";
                   } else{
                       $array_tmp[$index] = "?";
                   }
               }

               $args = implode(',',
                   array_map(function ($el){
                       return '('.implode(',',$el).')';
                   },
                   array_chunk(
                       $array_tmp
                       ,$column_length))
               ); // ((?,?,...) (?,?,?...))
               $sql = 'INSERT INTO store_supply_order (store_id, supply_product_id, quantity,created_time) values '.$args;
               $params_toBeinserted = array();
                foreach($supply_orders as $row){
                    foreach ($row as $value){
                        $params_toBeinserted[] = $value;
                    }
                }
               // Start transaction
               // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
               $dataConn->beginTransaction();
                try{
                   // Binding Params
                    $stmt = $dataConn->prepare($sql);

                    $stmt->execute($params_toBeinserted);

                    $dataConn->commit();
                   $thisObj = [];
                   if($stmt->rowCount()>0){
                       $thisObj["status"]="OK";
                       $thisObj["message"]="successful";
                       echo(json_encode($thisObj));
                   }
                   $stmt = null;

                }catch(Exception $ex){
                    $dataConn->rollBack();
                    $thisObj = [];
                    $thisObj["status"]="ERROR";
                    $thisObj["message"]=$stmt->errorCode()."<br>".$stmt->errorInfo();
                   echo(json_encode($thisObj));
                }
           }
        } //jsonObj route
    }//jsonObj

?>