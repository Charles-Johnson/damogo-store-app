<?php
/**
 * Created by IntelliJ IDEA.
 * User: charlie
 * Date: 2018-10-28
 * Time: 오후 7:09
 */

// Search a User by login_User_ID and password
// Search a user by ulogin_User_ID
// Login process
//

if(isset($request_obj->route)){
    $route = $request_obj->route;
    $params = isset($request_obj->param)?$request_obj->param:[];
    $result_response = new ResultResponse();

    switch($route){
        case 'create_user':
            create_user($params,$dataConn,$result_response, $SALT);
            break;
        case 'login_user':
            login_user($params,$dataConn,$SALT);
            break;
       default :
            echo(json_encode(""));
    }
}

function create_user($params, ResultResponse $result_response, PDO $dataConn, $SALT){
      logger(5,"create_user");//
     //TODO: what is login_user_id? need to verify
      $store_id = $params->store_id;
      $first_name = $params->first_name;
      logger(5,"first_name :".$first_name);
      $last_name = $params->last_name;
      $email = $params->email;
      $password = $params->password;
      $login_user_id = $params->login_user_id;
      $password = hash('sha256', $SALT.$password);

      //query
       $sql = "INSERT INTO store_user
                         (store_id, first_name,last_name, email, password, login_user_id,created_time)
                values  (:store_id, :first_name, :last_name, :email, :password, :login_user_id,NOW())";
       //bind
       $stmt = $dataConn->prepare($sql);
       $stmt->bindParam(":store_id",$store_id);
       $stmt->bindParam(':first_name',$first_name);
       $stmt->bindParam(':last_name',$last_name);
       $stmt->bindParam(':email',$email);
       $stmt->bindParam(':password',$password);
       $stmt->bindParam(':login_user_id',$login_user_id);

       // execute
       $dataConn->beginTransaction();
       try{
           $isSuccessful = $stmt->execute();
           $rowCount = $stmt->rowCount();
           $result_response->setSuccessful("Total ".($stmt->rowCount())."is inserted.");
           $dataConn->commit();
       }catch(Exception $ex){
           $dataConn->rollBack();
           $result_response->setError($stmt->errorCode().",".$stmt->errorInfo()[2]);
       }
       $stmt = null;
       echo(json_encode($result_response)) ;
}
/**
 * Login user for store user
 * @param $params
 * @param $dataConn
 * @param $SALT
 */
function login_user($params, PDO $dataConn, $SALT){

   logger(5,'session->'.json_encode($_SESSION));
   $login_user_id = $params->login_user_id;
   $password = $params->password;
   $result_response = [];


   if(!empty(get_store_user_infomration($login_user_id,$password))) {
       $_SESSION['logged_in'] = TRUE;
       $_SESSION['session_id'] = get_GUID();
       $ip_address = $_SERVER["REMOTE_ADDR"];
       $hashed_id = hash('sha256', $ip_address . $_SESSION['session_id']);
//           $action_time = date('Y-m-d H:i:s',time());
       $last_activity = time();//$action_time;
       $action_time = date('Y-m-d H:i:s',$last_activity);
       $dataConn->beginTransaction();
       try {
           // session
           $sql = "INSERT INTO store_session (hashed_id, ip_address, login_user_id,created_datetime,expire_datetime,store_id,store_user_id) 
                          VALUES(:hashed_id, :ip_address, :login_user_id,:action_time, :last_activity,:store_id, :store_user_id)";
           $stmt = $dataConn->prepare($sql);
           $stmt->bindParam(':hashed_id', $hashed_id);
           $stmt->bindParam(':ip_address', $ip_address);
           $stmt->bindParam(':login_user_id', $login_user_id);
           $stmt->bindParam(':action_time', $action_time);
           $stmt->bindParam(':last_activity', $last_activity);
           $stmt->bindParam(':store_id', $store_id);
           $stmt->bindParam(':store_user_id', $store_user_id);

           // execution
           $stmt->execute();
           $dataConn->commit();

           if ($stmt->rowCount() > 0) {
               $result_response['status'] = 'OK';
               $result_response['message'] = 'Successful';
               $_SESSION['hashed_id'] = $hashed_id;
               $_SESSION['action_time'] = $action_time;
               $_SESSION['login_user_id'] = $login_user_id;
           }
       } catch (Exception $ex) {
           $dataConn->rollBack();
           $result_response["status"] = "ERROR";
           $result_response["message"] = $ex->getMessage();
           logger(1, $ex->getMessage());
       }
   }else{

       $result_response["status"] = "ERROR";
       $result_response["message"] = "USER ID or PASSWORD not matched";
   }
    echo(json_encode($result_response));
}

function get_store_user_infomration($user_login_id, $password){
    global $dataConn, $SALT;

    $sql = "SELECT store_user_id, store_id,login_user_id,login_attempt, password 
           FROM store_user
           WHERE `login_user_id` =:login_user_id AND password = :password 
           LIMIT 1;";
    $hashed_password = hash('sha256',$SALT.$password);
    $row = null;
    try {
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':login_user_id', $user_login_id);
        $stmt->bindParam(':password', $hashed_password);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
    }catch(Exception $ex){
        logger(1,$ex);
    }
    return $row;
}


?>