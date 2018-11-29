<?php
/**
 * LOGIN Process wil initialize the session id
 * User: charlie
 * Date: 2018-11-27
 * Time: 오후 1:58
 */

use Kreait\Firebase\Factory;
use Kreait\Firebase\ServiceAccount;
logger(3, 'login.php');
require_once ('ResultResponse.php');

// idToken Check
// get user_id as email address
// get store_id, fro user_id
// create session
// insert into session table
// return session id

// check session table function
$result_response = new ResultResponse();
if(isset($request_obj->route) ) {
    $idToken = $request_obj->idToken??'';
    logger(3, "id token : " . $idToken);
    if(!empty($idToken)){
        $verfied_token  = get_valid_token($idToken);
        logger(5,"verified_token[".$verfied_token."]");
        if(!empty($verfied_token)) {
            $uid = $verfied_token->getClaim('sub');
            $email = $verfied_token->getClaim('email');
            $device_id = $request_obj->device_id??'';

            // find user by email : store_id, store_user_id, fb_uid,
            $result = json_decode('{}');
            $result =get_store_user_info_by_email($email);
           if($result){
               $result->device_id ='';
               $result->devcie_id = isset($device_id)?$device_id:'';
               // add info to session table
               $result_response = create_sesssion($result);
           }else{
               $result_response->setLoginError("User Not In List");
           }
        }else{
            $result_response->setLoginError("Invalid Token");
        }
    }else{
        $result_response->setLoginError("ID Token is empty");
    }
    echo(json_encode($result_response));
}



/**
 * Return a valid token which contains user records information after validation given by Firebase Library.
 * @param $idToken
 * @return \Lcobucci\JWT\Token|string
 */
function get_valid_token($idToken){
    logger(5, "get_valid_token");
    logger(5,"document root".$_SERVER['DOCUMENT_ROOT']);
    logger(5, "FIREBASE_SERVICE_ACCOUMT_PATH:" . FIREBASE_SERVICE_ACCOUNT);
    $serviceAccount = ServiceAccount::fromJsonFile(FIREBASE_SERVICE_ACCOUNT);
    $firebase = (new Factory)
        ->withServiceAccount($serviceAccount)
        ->create();
    $auth = $firebase->getAuth();
    $verifiedIdToken ='';

    try{
        logger(5, "before verfiedToken");
        $verifiedIdToken  = $auth->verifyIdToken( $idToken) ;
        logger(5, "after verfiedToken");
        logger(5, "authtime" . $verifiedIdToken->getClaim("auth_time"));
        logger(5, "system_time:" . date(DATE_RFC3339));

    }catch(\Kreait\Firebase\Exception\FirebaseException $fire_ex){
        if($fire_ex->getMessage() === "id-token-revoked") {
            logger(1, json_encode($fire_ex));
        }else{
            logger(1,json_encode($fire_ex));
        }
    }catch(\Firebase\Auth\Token\Exception\IssuedInTheFuture $e){
        logger(1,$e->getMessage());
        $verifiedIdToken = $e->getToken();
//        logger(3,"get_validToken : token : ".$verifiedIdToken);
        logger(5, "after verfiedToken");
        logger(5, "auth _time :" .gmdate(DATE_RFC3339,$verifiedIdToken->getClaim("auth_time")));
        logger(5, "system_time:" .gmdate(DATE_RFC3339));
        return $verifiedIdToken;
    }catch(\Firebase\Auth\Token\Exception\InvalidToken $e){
        logger(1, json_encode(  $e->getToken()->getClaims()));
        logger(1, $e->getMessage());
        logger(5, "InvalidToken Exeception : AFTEr ");
        logger(5, "auth _time :" .gmdate(DATE_RFC3339,$verifiedIdToken->getClaim("auth_time")));
        logger(5, "system_time:" .gmdate(DATE_RFC3339));
    }
    return $verifiedIdToken;
}

/**
 * Retrieve store user information ( store user_id, store_id, login_user_id, email , fb_uid) in array form
 * login_user_id  is a form of email address which will distinguish
 * @param $email
 * @return mixed
 */
function get_store_user_info_by_email ($email){
    logger(3,"get_store_user_info_by_email");
    global $dataConn;

    $sql = "SELECT store_user_id, store_id,login_user_id,fb_uid, email
           FROM store_user
           WHERE `login_user_id` =:login_user_id 
           LIMIT 1;";
    try {
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(':login_user_id', $email);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
    }catch(Exception $ex){
        logger(1,$ex);
    }
    return $row;
}

/**
 *  Create a session id to keep state of a user. A session id will be created with get_GUID() function.
 *  However, a session id in the database will be different from a session id given to a user. Storing session id
 *  will be hashed with device id and be encoded in SHA256 method.
 *  Session time out ( expire_datetime) will be set to 7 days from login time.
 * @param $store_user_info An array of ( store user_id, store_id, login_user_id, email , fb_uid)
 * @return ResultResponse
 */
function create_sesssion($store_user_info){
   global $dataConn;
    $result_response = new ResultResponse();
   $session_id = get_GUID();
   $device_id = $store_user_info["device_id"]??'';
   $hashed_id  = hash('sha256',$device_id.$session_id);
   $login_user_id = $store_user_info["login_user_id"];
    $store_id = $store_user_info["store_id"];
    $store_user_id = $store_user_info["store_user_id"];


   $dataConn->beginTransaction();
    logger(5, "session id: " . $session_id);
    logger(5,"session id in db:".$hashed_id);
   try{
       $sql =
"INSERT INTO store_session
        (hashed_id,login_user_id, store_id, store_user_id, device_id, created_datetime, expire_datetime)
 VALUE (:hashed_id,:login_user_id, :store_id, :store_user_id, :device_id, NOW(), NOW()+ INTERVAL 100 YEAR );";

       $stmt = $dataConn->prepare($sql);
       $stmt->bindParam(":hashed_id",$hashed_id);
       $stmt->bindParam(":login_user_id",$login_user_id);
       $stmt->bindParam(":store_id",$store_id);
       $stmt->bindParam(":store_user_id",$store_user_id);
       $stmt->bindParam(":device_id",$device_id);

       // execution
       $stmt->execute();
      if($stmt->rowCount()>0) {
          $result_response->setSuccessful();
          $return_obj = new stdClass();
          $return_obj->session_id = $session_id;
//          $result_response->setData("{session_id:".$session_id."}");
          $result_response->setData($return_obj);
      }else{
          $result_response->setLoginError("Session Error");
      }
      $dataConn->commit();
   }catch(Exception $ex) {
       $dataConn->rollBack();
       logger(1, $ex->getMessage());
       $result_response->setPDOWriteError();
   }
   return $result_response;
}
