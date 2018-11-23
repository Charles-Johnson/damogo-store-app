    <?php
    /**
     * Created by IntelliJ IDEA.
     * User: charlie
     * Date: 2018-10-11
     * Time: 오후 6:00
     */
    use Kreait\Firebase\Factory;
    use Kreait\Firebase\ServiceAccount;
    require('./vendor/autoload.php');
    require ('./src/includes/function.php');
    require('./src/apidb.php');
    require_once('./src/ResultResponse.php');

    // set error handler will redirect all error message to outside log file
    set_error_handler('customErrorHandler');
    $result_response = new ResultResponse();

   //echo('<p>hello</p>');

    $input ="";
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    logger(5,">>>>>>>>>>>>>>>>>>>>>>>input string <<<<<<<<<<<<<<<<<<<<<<<<");
    logger(5,$inputStr);
    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.
    $input_method = "";
    $request_obj = stdClass::class;
    logger(5, "JSON OBJECT");
    logger(5, json_encode($jsonObj));
    if(isset($jsonObj)){
        $request_obj = $jsonObj ;
        $input_method = "php input";
    }else{
        // case :  multipart
        //convert POST to object undder request_obj
       $request_obj['route']  = $_POST['route']??'';
       $request_obj['params'] = $_POST['params']??'';
       $request_obj['params'] = json_decode($request_obj['params']);
       $request_obj = json_decode(json_encode($request_obj));
       $input_method = "multipart";
    }


    // Login Id Validation
    $request_uri = explode('?', $_SERVER['REQUEST_URI'], 2);
    $route = $request_uri[0];

    // $TOKEN_VALIDATION : global flag to use validation or not.
    // if use google firebase as authentication : TOKEN_VALIDATION_FLAG is true
    logger(5,isset($verifiedIdToken)?json_encode($verifiedIdToken->getClaims()):"not verified by firebase token");
    if($TOKEN_VALIDATION_FLAG) // TURE, if we use Firebase Token id
    {
        $idToken = isset($request_obj->idToken)?$request_obj->idToken:null; // what if idToken is not here

        $verifiedIdToken= isset($idToken)?get_valid_token($idToken):null;

        // check
       if(isset($verifiedIdToken)&& !empty($verifiedIdToken))
       {
           $uid  = isset( $verifiedIdToken)? $verifiedIdToken->getClaim('sub'):null ;
           $email  = isset( $verifiedIdToken)? $verifiedIdToken->getClaim('email'):null ;
           if(isset($uid)) {
               $store_user_info = get_store_id_n_user_id_with_uid($uid, $dataConn);
               if(isset($store_user_info)){
                   $request_obj->params->store_user_id = $store_user_info["store_user_id"] ;
                   $request_obj->params->store_id = $store_user_info["store_id"] ;
                   logger(5,"store_user_id[".$request_obj->params->store_user_id."]");
                   logger(5,"store_id".$request_obj->params->store_id."]");
               }else{
                   $route = "/damogo_store/logout";
               }
           }else{
               $route = "/damogo_store/logout";
           }
       }
    }//TOKEN validation flag
    else{

       $uid = $request_obj->idToken??'' ;
       logger(5,">>>>>>>>>>>>>>>>>test id token:".$uid);
       $store_user_info = get_store_id_n_user_id_with_uid($uid, $dataConn);
       if(isset($store_user_info)){
           $request_obj->params->store_user_id = $store_user_info["store_user_id"] ;
           $request_obj->params->store_id = $store_user_info["store_id"] ;
           logger(5,"store_user_id[".$request_obj->params->store_user_id."]");
           logger(5,"store_id[".$request_obj->params->store_id."]");
       }else{
           $route = "/damogo_store/logout";
       }
    }

    logger(3, "route:".$route);

    switch ($route) {
        case '/damogo_store/':
            require './src/login.html';
            break;

        case '/damogo_store/store_product.html':
        case '/damogo_store/product.html':
            require './src/view/store_product.html';
            break;
        // Product Template page
        case '/damogo_store/product':
        case '/damogo_store/template':
            require './src/store_product.php';
            break;
        // Offer page
        case '/damogo_store/offer':
            require './src/store_offer.php';
            break;
        case '/damogo_store/offer.html':
            require './src/view/store_offer.html';
            break;
            // profile page
        case '/damogo_store/profile.html':
            require './src/view/store_profile.html'; //
            break;
        case '/damogo_store/profile':
            require './src/store_profile.php';
            break;

        case '/damogo_store/supply.html':
            require './src/view/store_supply.html';
            break;
        case '/damogo_store/supply':
            require './src/store_supply.php';
            break;
        case '/damogo_store/login.html':
            require './src/view/firebase_login_example.html';
            break;
        case '/damogo_store/logout':
            require './src/view/logout.html';
            break;
        // Everything else
        default:
            header('HTTP/1.0 404 Not Found');
            require './404.php';
            break;
    }

    function  assign_storeId_storeUserId ( $request_obj)
    {
        $input_var = $request_obj;

        if(!empty($input_var)) {
            if (!empty($input_var->store_id)) {
                $input_var->params->store_id = $input_var->store_id;
            } else {
                $input_var->params->store_id = !empty($input_var->param->store_id) ? $input_var->param->store_id : "";
            }

            if (!empty($input_var->store_user_id)) {
                $input_var->params->store_user_id = $input_var->store_user_id;
            } else {
                $input_var->params->store_user_id = !empty($input_var->param->store_user_id) ? $input_var->param->store_user_id : "";
            }
        }
        return $input_var;
    }

    function get_valid_token($idToken){
        $serviceAccount = ServiceAccount::fromJsonFile(FIREBASE_SERVICE_ACCOUNT);
        $firebase = (new Factory)
            ->withServiceAccount($serviceAccount)
            ->create();
        $auth = $firebase->getAuth();
        $verifiedIdToken ='';

        try{
            $verifiedIdToken  = $auth->verifyIdToken( $idToken,true) ;
        }catch(\Kreait\Firebase\Exception\FirebaseException $fire_ex){
            if($fire_ex->getMessage() === "id-token-revoked") {
                logger(1, json_encode($fire_ex));
            }else{
                logger(1,json_encode($fire_ex));
            }
        }catch(Exception $e){
            logger(1,$e->getMessage());
        }
        return $verifiedIdToken;
    }


    //} // if-else session logged in check
    ?>
