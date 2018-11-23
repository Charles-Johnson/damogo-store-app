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
    $status ='OK', $message ='SUCCESSFUL', $data=null;

    public function __construct( $status = 'OK', $message ='successful',$data=null)
    {
        $this->status =  $status;
        $this->message = $message;
        $this->data = $data;
    }

    public function setStatus($status)
    {
        $this->status =  $status;
    }
    public function setMessage($message)
    {
        $this->message =  $message;
    }
    public function setData($data)
    {
        $this->data = $data;
    }
    public function setSuccessfulSelect($data){

        $this->status="OK";
        $this->message="sucessful";
        $this->data = $data;
    }
    public function setSuccessful($message="successful"){
        $this->status="OK";
        $this->message= $message;
    }
    public function setNoAvailable($message="No Available Data"){
       $this->status="OK";
       $this->message= $message;
    }
    public function setError($message="Error"){
        $this->status="ERROR";
        $this->message=$message;
    }
    public function setPDOError($message="Error While Retrieving"){
        $this->status ="ERR_02" ;
        $this->message = $message;
    }
    public function setValidationError($message="Invalid Parameters Error"){
       $this->status=  "ERR_01";
       $this->message= $message;
    }

    public function clearAll(){
        $this->status = "OK";
        $this->message = "successful";
        $this->data = null;
    }

    public function jsonSerialize()
    {
        // TODO: Implement jsonSerialize() method.
        if(is_null($this->data)){
            return [ 'status'=>$this->status,
                       'message'=>$this->message
                    ];
        }else{
             return [ 'status'=>$this->status,
                       'message'=>$this->message,
                        'data'=>$this->data
                    ];
        }
    }
}