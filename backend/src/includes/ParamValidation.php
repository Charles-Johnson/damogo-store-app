<?php
/**
 * A collection of parameter value validation methods.
 * User: charlie
 * Date: 2018-11-12
 * Time: 오후 4:12
 */

namespace damogo\Util;

class ParamValidation{
    public function validateDate($date, $format="Y-m-d"){
        $temp_date = DateTime::createFromFormat($format,$date);
        return $temp_date && $temp_date->format($format) === $date;
    }
}
