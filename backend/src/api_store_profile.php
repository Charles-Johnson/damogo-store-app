<?php
    $input = "";

require('apidb.php');  // Get db connection.
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    file_put_contents("apistuff.log", $inputStr.PHP_EOL, FILE_APPEND);  // Logging input to external file.

    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.

    if (isset($jsonObj)) {  // Was object created?
        if( isset($jsonObj->route)){// does the route exist
           if($jsonObj->route === "update_store_profile"){
               $params = $jsonObj->param;

               // prepare data
              //TODO: validate value before inserting into database
              //TODO: Database schema table reconfigure for this product .

                $owner_name = $params->owner_name;
                $store_name = $params->store_name;
                $postal_address = $params->postal_address;
                $phone_number = $params->phone_number;
                $homepage = $params->homepage;
                $open_hours = $params->open_hours;
                $open_days = $params->open_days;
                $store_user_id = $params->store_user_id;
                $store_id = $params->store_id;
               // prepare and bin
               // Start transaction
               // transaction try catch comes from http://thisinterestsme.com/php-pdo-transaction-example/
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
           }else if( $jsonObj->route === 'get_store_profile'){
              //param
               $params = $jsonObj->param;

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
               $newResults =[];
               $newResults['status'] = 'OK';
               $newResults['message'] = '';
               $newResults['result'] = new stdClass();
               $newResults['result']= $row;

               // return message
               echo(json_encode($newResults));

           } //get_store_profile
        } //jsonObj route
    }//jsonObj

?>