<?php

/**
 * ResultResponse class will generate a continuous form of response back to client
 * It will also contain Status and message in JSON format.
 * User: charlie
 * Date: 2018-10-26
 * Time: 오후 9:21
 */

class ResultResponse implements JsonSerializable
{

    private
    $status ='OK', $message ='SUCCESSFUL', $result=null;

    public function __construct( $status = 'OK', $message ='successful',$result=null)
    {
        $this->status =  $status;
        $this->message = $message;
        $this->result = $result;
    }

    public function setStatus($status)
    {
        $this->status =  $status;
    }
    public function setMessage($message)
    {
        $this->message =  $message;
    }
    public function setData($result)
    {
        $this->result = $result;
    }
    public function setSuccessfulSelect($result){

        $this->status="OK";
        $this->message="sucessful";
        $this->result = $result;
    }
    public function setSuccessful($message="successful"){
        $this->status="OK";
        $this->message= $message;
    }
    public function setNoAvailable($message="No  Data"){
       $this->status="OK";
       $this->message= $message;
        $empty_array =[];
        $this->setData($empty_array);
    }
    public function setError($message="Error"){
        $this->status="ERROR";
        $this->message=$message;
    }
    public function setPDOError($message="Error While Retrieving"){
        $this->status ="ERR_02" ;
        $this->message = $message;
        $this->result = [];
    }
    public function setValidationError($message="Invalid Parameters Error"){
       $this->status=  "ERR_01";
       $this->message= $message;
        $this->result = [];
    }
    public function setLoginError($message = "Login Error"){
       $this->status = "ERR_03" ;
       $this->message =$message;
        $this->result = [];
    }
    public function setPDOWriteError($message="While writing data, Error occurred"){
        $this->status = "ERR_04" ;
        $this->message =$message;
        $this->result = [];
    }

    public function isOKstatus()
    {
        return $this->status==="OK"?true:false;
    }

    public function getData(){
        return $this->result;
    }

    public function clearAll(){
        $this->status = "OK";
        $this->message = "successful";
        $this->result = null;
    }

    public function jsonSerialize()
    {
        // TODO: Implement jsonSerialize() method.
        if(is_null($this->result)){
            return [ 'status'=>$this->status,
                       'message'=>$this->message
                    ];
        }else{
             return [ 'status'=>$this->status,
                       'message'=>$this->message,
                        'result'=>$this->result
                    ];
        }
    }

}