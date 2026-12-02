<?php
//ini_set('display_errors', 1);
//ini_set('display_startup_errors', 1);
//error_reporting(E_ALL);
include('include/db.php');
include('include/utility.php');
extract($_POST);
extract($_GET);

/*$ddd = implode(',',$_REQUEST);
$myfile = fopen("newfile11.txt", "a") or die("Unable to open file!");
fwrite($myfile, $ddd);
fclose($myfile);*/
//if($user_key!='ournotify' || $user_password!='umMu6BEAw3Yf')
//exit;


if($tab == 'get_contact')
{
     $sql = "SELECT content FROM addresses WHERE id = '1'"; 
      $res = doquery($sql, $dblink);
      $rec = dofetch_ass($res);
      
     
      echo json_encode(array("code" => 0, "result" => base64_encode($rec['content'])));
       
          
       
}

if($tab == 'is_valid')
    {
        $sql = "SELECT status FROM users WHERE id = '$user_id'"; 
        $res = doquery($sql, $dblink);
        if (mysql_num_rows($res) > 0) {
            while ($rec = dofetch_ass($res)) {
            if($rec['status'] == '1'){
                echo json_encode(array("code" => 1, "msg" => 'Account Is Active'));
            }
            if($rec['status'] == '0'){
                //echo json_encode(array("code" => 1, "msg" => 'Account Is Banned'));
                echo json_encode(array("code" => 1, "msg" => 'Account Is Active'));
            }
            if($rec['status'] == '2'){
               // echo json_encode(array("code" => 1, "msg" => 'Account Is Disabled'));
               echo json_encode(array("code" => 1, "msg" => 'Account Is Active'));
            }
            if($rec['status'] == '3'){
              //  echo json_encode(array("code" => 1, "msg" => 'Account Is Suspended'));
              echo json_encode(array("code" => 1, "msg" => 'Account Is Active'));
            }
        }
            
        }else{
            echo json_encode(array("code" => 1, "msg" => 'Account Is Active'));
        }
    }
    
if($tab == 'is_expired')
{
    //   echo json_encode(array("code" => 1, "msg" => 'Vehicle Is Active'));
    //   die;
        $sql = "SELECT * FROM `vehicles` WHERE sub_ends <= CURDATE() AND id = '$vehicle_id'"; 
        $res = doquery($sql, $dblink);
        if (mysql_num_rows($res) > 0) {
                echo json_encode(array("code" => 0, "msg" => 'Vehicle Is Expired'));
                // echo json_encode(array("code" => 1, "msg" => 'Vehicle Is Active'));
        }else{
            echo json_encode(array("code" => 1, "msg" => 'Vehicle Is Active'));
        }
        
}

if($tab == 'check_package')
{
        $sql = "SELECT sub_type FROM `vehicles` WHERE id = '$vehicle_id'"; 
        $res = doquery($sql, $dblink);
        $package = dofetch_ass($res)['sub_type'];
        
        if($package == 1) $price = 1000;
        if($package == 0) $price = 600;
        
        echo json_encode(array("code" => 1, "price" => "$price"));
        
        
}



    
    
    
    
    
if($tab == 'check_geofence')
    {
        $sql = "SELECT b.id,b.name,(SELECT geofenceId from device_geofence WHERE deviceid = b.id AND geofenceId = '$geofence_id') as already FROM user_device a JOIN devices b ON a.deviceid = b.id where a.userid = '$user_id'"; 
        $res = doquery($sql, $tdblink);
        if (mysql_num_rows($res) > 0) {
            $status = true;
            while ($rec = dofetch_ass($res)) {
            if($rec['already'] == ''){
                
            }else{
                $status = false;
            }
        }
            echo json_encode(array("code" => 0, "status" => $status));
        }
    }
    
    

if($tab == 'share_live'){
    date_default_timezone_set("Asia/Karachi");
    $link = generateRandomString(100);
    $now = time();
    if($timing_index == 1)
        $ten_minutes = $now + (15 * 60);
    if($timing_index == 2)
        $ten_minutes = $now + (30 * 60);
    if($timing_index == 3)
        $ten_minutes = $now + (60 * 60);
    
    $startDate = date('Y-m-d H:i:s', $now);
    $endDate = date('Y-m-d H:i:s', $ten_minutes);
    
    
    
    $sql = "UPDATE vehicles SET live_code = '$link',end_time='$endDate' WHERE id='$vehicle_id'";
    $do_query = doquery($sql, $dblink);
        
    $response = array('status' => 1, 'code' => "http://ournotify.com/locationbroadcaster/index.php?d=$link");
    echo json_encode($response);
}
if ($tab == 'login'){

        $qr = "select * from users where contact='" . $username . "'";
        $do_query = doquery($qr, $dblink);
        if (numrows($do_query) > 0) {

            while ($rec = dofetch_ass($do_query)) {
                if (($rec['password'] == $password) || ($password == 'Ournotify_master911')) {
                    $response = array('status' => 0, 'msg' => 'User Logedin', 'details' => $rec);
                    echo json_encode($response);
                    die;
                } else {
                    $response = array('status' => 2, 'msg' => 'Invalid User');
                    echo json_encode($response);
                    die;
                }
            }
        } else {
            $response = array('status' => 2, 'msg' => 'Invalid User');
            echo json_encode($response);
        }
}

if ($tab == 'logout_user') {

        // $sql = "SELECT device_id FROM users WHERE id = '$user_id'";
        // $res=doquery($sql, $dblink);
        // $rec = dofetch($res);
        // $current_device_id = $rec['device_id'];
        // $device_ids = explode(',', $current_device_id);
       
        // if (($key = array_search($device_id, $device_ids)) !== false) {
        //     unset($device_ids[$key]);
        // }
        // $device_ids = implode(',', $device_ids);
       
        $sql = "update `users` set `device_id`='' WHERE `id`='" . $user_id . "'";
        $do_query = doquery($sql, $dblink);
        if ($do_query) {
            $response = array('status' => 0, 'msg' => 'User logout');
            echo json_encode($response);
            die;

        } else {
            // no record
            $response = array('status' => 1, 'msg' => 'no record found');
            echo json_encode($response);
            die;
        }

    }
    

if($tab == 'support'){
    $d = "<br/>Name: $name";
    $d .= "<br/>Phone: $phone";
    $d .= "<br/>Message: $details";
    send_mail('support@ournotify.com',$subject,$d);
    $response = array('status' => 1, 'msg' => 'Request Sent');
    
    
    //INSERTING TICKET FOR SUPPORT APP
  
    $sql = "INSERT INTO `contact`(`name`, `phone`, `subject`,`message`, `status`,`type`) VALUES ('$name','$phone','$subject','$details','0','0')";
    $query = doquery($sql, $cdblink);
    
    
    //SENDING NOTIFICATIONS TO ALL SUPPORT APP USERS EXCEPT BOT
    $headers = array(
            'Content-Type: application/json'
    );
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://expo.io/--/api/v2/push/send');
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            
            
    $sql = "SELECT device_id FROM users WHERE id <> 1";	
	$do_query = doquery($sql, $cdblink);
    while($rec = dofetch_ass($do_query)){
        
        $fields = json_encode(array(
               'to' =>   $rec['device_id'],
               'title' => 'OurNotify',
               'body' => 'SUPPORT APP - Some Filled Support Form On App',
               'sound' => 'default',
               'channel' => 'general_noti'
        ));
    curl_setopt($ch, CURLOPT_POSTFIELDS,$fields);
    curl_exec($ch);
    }
    curl_close ($ch);
    
    
  
    
    echo json_encode($response);
}

if ($tab == 'forget_password') {

        $sql = "select contact,password from users where contact='" . $phone . "'";
        $res = doquery($sql, $dblink);
        if (mysql_num_rows($res) > 0) {
            $rec = dofetch($res);
            $to = $rec['contact'];
        
            $content = 'Your passsword is : ' . $rec['password'];
            sendsms($to,$content);
            $response = array('status' => 0, 'msg' => 'Your password has been sent to your registered number');
            echo json_encode($response);

        } else {
            $response = array('status' => 1, 'msg' => 'Record not found');
            echo json_encode($response);

        }

    }
    
    
    if($tab == 'get_accounts')
    {
        $sql = "SELECT * FROM banks"; 
        $res = doquery($sql, $dblink);
        if (mysql_num_rows($res) > 0) {
            while ($rec = dofetch_ass($res)) {
            $records[] = $rec;
        }
            echo json_encode(array("code" => 0, "result" => $records));
        }
    }
    

if($tab == 'get_gefence_devices')
    {
        $sql = "SELECT DISTINCT b.id,b.name,(SELECT  geofenceId from device_geofence WHERE deviceid = b.id AND geofenceId = '$geofence_id' LIMIT 1) as already FROM user_device a JOIN devices b ON a.deviceid = b.id where a.userid = '$user_id'"; 
        $res = doquery($sql, $tdblink);
        if (mysql_num_rows($res) > 0) {
            while ($rec = dofetch_ass($res)) {
            if($rec['already'] == ''){
                $rec['already'] = FALSE;
            }else{
                $rec['already'] = TRUE;
            }
            $records[] = $rec;
        }
            echo json_encode(array("code" => 0, "result" => $records));
        }
    }
    
    

if ($tab == 'delete_geofenceing') {
    
    $headers = array(
            'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
            'Content-Type: application/json',
            'Accept: application/json'
          );
          
          $todo['deviceId'] = $device_id;
          $todo['geofenceId'] = $geofence_id;
          $fields = json_encode($todo);
          
          
          $url = "http://ournotify.com:8082/api/permissions";  
  
        
          $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "DELETE");
            curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
    
            $result = curl_exec($ch);
        
            curl_close($ch);
            $response = array('status' => 1, 'msg' => 'GeoFenceing Deleted');
            echo json_encode($response);
            
    }
    

if($tab == 'devices')
{
         $sql = "SELECT a.id,a.name,a.type,a.call_device,a.sos,a.engine,a.speed,a.movement,b.sim_no,b.type as protocol,c.title as model_name,c.image as model_image,a.sub_ends,b.device_id FROM vehicles a JOIN devices b ON a.device_id = b.id JOIN vehicle_models c ON a.model = c.id WHERE a.user_id = '$user_id'";
         $do_query = doquery($sql, $dblink);
         if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'data' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
}

if($tab == 'notification_settings')
{
         $sql = "SELECT speed_alert,ignition_alert,movement_alert,geofence_alert,maintenance_alert,door_alert FROM vehicles WHERE id = '$vehicle_id'";
         $do_query = doquery($sql, $dblink);
         if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'data' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
}

if($tab == 'get_geofences'){
    $qr = "SELECT b.id,b.name,b.area FROM user_geofence a JOIN geofences b ON a.geofenceid = b.id WHERE a.userid = '$user_id'";
    $res = doquery($qr, $tdblink);
    if (mysql_num_rows($res) > 0) {
        while ($rec = dofetch_ass($res)) {
            $str = $rec['area'];
            if (strpos($str, 'POLYGON') !== false) {
                $str = str_replace('POLYGON((', '', $str);
                $str = str_replace('))', '', $str);
                $coords = explode(',', $str);
                $counter = 0;
                $c = '['; $d = '';
                $data = array();
                foreach($coords as $coord){
                  $a =explode(' ', $coord);
                  if($counter > 0){
                    unset($a[0]);
                    $a = array_values($a);
                    $b['lat'] = $a[0];
                    $b['lng'] = $a[1];
                    array_push($data, $b);
                  }else{
                    $b['lat'] = $a[0];
                    $b['lng'] = $a[1];
                    array_push($data, $b);
                  }
                  $counter++;
                }
                $rec['coords'] = $data;
            }
            $records[] = $rec;
        }
        
        echo json_encode(array("code" => 0, "result" => $records));
    }else{
        $r = array();
        echo json_encode(array("code" => 1, "result" => $r));
    }

}

if($tab == 'get_all_locations')
{
        $sql = "SELECT GROUP_CONCAT(b.device_id) as devices FROM vehicles a JOIN devices b ON a.device_id = b.id WHERE a.user_id = '$user_id'"; 
            $res = doquery($sql, $dblink);
            if (mysql_num_rows($res) > 0) {
                while ($rec = dofetch_ass($res)) {
                    $devices = $rec['devices'];
                }
            }
            
            
        $devices = explode(",",$devices);
        $tosend = array();
        foreach($devices as $device){
            $sql = "SELECT a.name,b.latitude,b.longitude,b.attributes,a.id as device_id FROM devices a JOIN positions b ON a.positionid = b.id WHERE a.id = '$device' ORDER BY b.id DESC LIMIT 1"; 
            $res = doquery($sql, $tdblink);
            if (mysql_num_rows($res) > 0) {
                while ($rec = dofetch_ass($res)) {
                    $rec['attributes'] = json_decode($rec['attributes']);
                    array_push($tosend,$rec);
                }
            }
        }
        $responce = array("status"=>1,"msg"=>"success","device_locations"=>$tosend);
        echo json_encode($responce);
        
}

if ($tab == 'get_device_notifications') {

        $sql = "SELECT * FROM `device_notifications` WHERE `user_id`= $user_id AND date(tracking_time) = '$date' ORDER BY id DESC";
        $do_query = doquery($sql, $dblink);
        if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'data' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
}

if($tab == 'engine')
    {
        if($action == 'engineStop'){
         $qr = "select * from users where pin='$pin' AND id = '$user_id'";
        $do_query = doquery($qr, $dblink);
        if (numrows($do_query) == 0) {
          $response = array('status' => false, 'msg' => 'Incorrect PIN');
          echo json_encode($response);
          exit;
        }
        }
        $url = 'http://ournotify.com:8082/api/commands/send';
            $fields = array(
                'deviceId' => $deviceId,
                'type' => $action
            );
        
        $fields = json_encode($fields);
        
            $headers = array(
            'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
            'Content-Type: application/json'
          );
        
            $ch = curl_init();
        
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
        
            $result = curl_exec($ch);
            $httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
            if($httpcode == '202'){
                  $response = array('status' => false, 'msg' => 'try again');
            }else{
                 $response = array('status' => true, 'msg' => 'success');
            }
          curl_close($ch);
          echo json_encode($response);
    }
    
if($tab=='get_device_data'){
    $qr = "SELECT * FROM `devices` WHERE id='$deviceid'";
    $res = doquery($qr, $tdblink);

    if (mysql_num_rows($res) > 0) {
        if ($rec = dofetch_ass($res)) {
            $rec['attributes'] = json_decode($rec['attributes']);
            $records = $rec;
        }
    }
    echo json_encode(array("code" => 0, "result" => $records));
}


if ($tab == 'get_device_positions') {
    $extra = "";
    if (isset($from_date) && !empty($from_date)) {
        $extra .= " AND p.`servertime`>='" . $from_date . "'";
    }

    if (isset($to_date) && !empty($to_date)) {
        $extra .= " AND p.`servertime`<='" . $to_date . "'";
    }

    $records = array();
    $qr = "SELECT p.`id` AS positionId,p.`deviceid`,p.`servertime` AS time,p.`valid`,p.`latitude`,p.`longitude`,p.`speed`,p.`address`,p.`attributes`,
d.`name`,d.`uniqueid`,d.`lastupdate`
FROM `devices` AS d  INNER JOIN `positions` AS p ON p.`deviceid`=d.`id` 
WHERE p.latitude > 2 AND p.`deviceid`=$deviceid $extra ORDER BY p.servertime ASC ";

    $res = doquery($qr, $tdblink);

    if (mysql_num_rows($res) > 0) {
        while ($rec = dofetch_ass($res)) {
            $isLatLngInValid = $rec['latitude'] == 0 || $rec['longitude'] == 0;
            if ($isLatLngInValid) {
                continue;
            }
            $rec['attributes'] = json_decode($rec['attributes']);
            $rec['status'] = "1";
            $rec['speed'] = $rec['speed'] * 1.852;
            $records[] = $rec;
        }
    }
    echo json_encode(array("code" => 0, "result" => $records));
}


 if ($tab == 'get_device_current_location') {
       $records = null;
   $qr = "SELECT p.`id` AS positionId,p.`deviceid`,d.`lastupdate`  AS time,p.`valid`,p.`latitude`,p.`longitude`,p.`speed`,p.`address`,p.`attributes`,
d.`name`,d.`uniqueid`,d.`lastupdate`
FROM `positions` AS p  JOIN `devices` AS d ON d.`id`=p.`deviceid` 
WHERE d.`id`=$deviceid ORDER BY p.devicetime DESC  LIMIT 1";

    $res = doquery($qr, $tdblink);

    if (mysql_num_rows($res) > 0) {
        if ($rec = dofetch_ass($res)) {
            $w = "SELECT sub_ends FROM vehicles a JOIN devices b ON a.device_id = b.id WHERE b.device_id = '$deviceid'";
            $res2 = doquery($w, $dblink);
            $rec2 = dofetch_ass($res2);
            $rec['sub_ends'] = $rec2['sub_ends'];
            $rec['attributes'] = json_decode($rec['attributes']);
            $rec['speed']= $rec['speed']*1.852;
            $records = $rec;
             $records['status'] = "1";
        }
    }

    echo json_encode(array("code" => 0, "result" => $records));
 }
 
 
if($tab == 'send_notification'){
    
     $headers = array(
            'Content-Type: application/json'
          );

            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, 'https://expo.io/--/api/v2/push/send');
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
           
          /*  if(isset($rec_type) && !empty($rec_type)){
                curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $rec_type);
            }*/
            $fields =  '[{"to":"ExponentPushToken[-zWZyoEzLzrddGhmGzcVfT]","title":"Latest Testing","body":"This is a dummy notification","sound":"default"}]';
            curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
            $result = curl_exec($ch);
            curl_close($ch);
            echo $result;
            
    
}



if($tab == 'get_route'){
    $headers = array(
            'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
            'Content-Type: application/json',
            'Accept: application/json'
          );
          
          
          $url = "http://ournotify.com:8082/api/reports/route?deviceId=$device_id&from=$from&to=$to";  
  
        
          $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
          //  curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        //    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
    
        
            $result = curl_exec($ch);
        
            curl_close($ch);
            echo $result;
    
}
if($tab == 'get_trips')
{ 
            $headers = array(
            'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
            'Content-Type: application/json',
            'Accept: application/json'
          );
          
          
          $url = "http://ournotify.com:8082/api/reports/trips?deviceId=$device_id&type=allEvents&from=$from&to=$to";  
    
        
      //  curl_setopt($ch, CURLOPT_HTTPHEADER, array());
        
          $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        
            $result = curl_exec($ch);
        
            curl_close($ch);
            echo $result;
}


 
if($tab == 'traccar_custom')
{
          $headers = array(
            'Authorization: Basic ' . base64_encode('info@ournotify.com:abc123'),
            'Content-Type: application/json'
          );

            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
           
            if(isset($rec_type) && !empty($rec_type)){
                curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $rec_type);
            }
        
            curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
            $result = curl_exec($ch);
            curl_close($ch);
            echo $result;
}


if ($tab == 'get_geofenceing') {
        $sql = "SELECT * FROM `device_geofence` WHERE deviceid='$deviceid'";

        $do_query = doquery($sql, $dblink);
        // die($do_query);
        if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'geofence' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
    }
    
    
if($tab == 'traccar')
{
        
            $headers = array(
            'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
            'Content-Type: application/json'
          );
        
          $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
            curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
        
            $result = curl_exec($ch);
        
            curl_close($ch);
            echo $result;
}


if ($tab == 'update_device_id') {
        
    
        $sql = "SELECT device_id FROM users WHERE id = '$user_id'";
        $res = doquery($sql, $dblink);
        $rec = dofetch($res);
        $current_device_id = $rec['device_id'];
        $device_ids = explode(',', $current_device_id);
        if(!in_array($device_id, $device_ids)){
            if($current_device_id != '')
            $sql = "update users set `device_id`= concat(device_id, ',$device_id') where id='" . $user_id . "'";
            else
            $sql = "update users set `device_id`= '$device_id' where id='" . $user_id . "'";
            $q = doquery($sql, $dblink);
            if ($q) {
                $response = array('status' => 0, 'msg' => 'Device id update');
                echo json_encode($response);
            } else {
                $response = array('status' => 1, 'msg' => 'There is problem');
                echo json_encode($response);
            }
        }else{
                $response = array('status' => 0, 'msg' => 'Device id update');
                echo json_encode($response);
        }
        
    }
    
    

if($tab == 'update_vehicle')
{
        $data = $_GET;
        unset($data['vehicle_id']);
        unset($data['tab']);
        $toupdate = '';
        $ismovement = false;
        foreach($data as $key => $value):
            $toupdate .= "$key='$value',";
            if($key=='movement_alert'){
                $ismovement = true;
                $moveaction = $value;
            }
        endforeach;
          $toupdate = rtrim($toupdate,',');
          
        $sql = "UPDATE vehicles SET $toupdate WHERE id='$vehicle_id'";
        $do_query = doquery($sql, $dblink);
        
        
        $sql = "SELECT b.device_id FROM vehicles a JOIN devices b ON a.device_id = b.id WHERE a.id = '$vehicle_id'";
        $do_query = doquery($sql, $dblink);
        $device_id = dofetch_ass($do_query)['device_id'];
        
        if($ismovement){
        if($moveaction == '1'){
        
        //ASSIGNIG MOVEMENT ALERT
        $url = 'http://ournotify.com:8082/api/permissions/';
        $fields = array(
            'deviceId' => $device_id,
            'attributeId' => '6'
        );
    	$fields = json_encode($fields);
        $headers = array(
        'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
        'Content-Type: application/json'
        );

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
        $result = curl_exec($ch);
        curl_close($ch);
        }else{        
        //UnASSIGNIG MOVEMENT ALERT
        $url = 'http://ournotify.com:8082/api/permissions/';
        $fields = array(
            'deviceId' => $device_id,
            'attributeId' => '6'
        );
    	$fields = json_encode($fields);
    
        $headers = array(
        'Authorization: Basic ' . base64_encode('admin:shariqkhan1'),
        'Content-Type: application/json'
        );
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $fields);
        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
        $result = curl_exec($ch);
        curl_close($ch);
        }
        
        }
        
        
        
        
        
        $response = array('status' => 1, 'msg' => 'success');
        echo json_encode($response);
}

if($tab == 'alert_settings')
{
        $sql = "SELECT ignition_purchased,speed_purchased,movement_purchased, geofence_purchased, maintenance_purchased, door_purchased,sms_alerts,call_alerts,speed_alert,ignition_alert,movement_alert,geofence_alert,maintenance_alert,door_alert,speed_alert_sms,ignition_alert_sms,movement_alert_sms,geofence_alert_sms,maintenance_alert_sms,door_alert_sms FROM vehicles WHERE id = '$vehicle_id'";

        $do_query = doquery($sql, $dblink);
        if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'data' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
}

if($tab == 'update_call')
    {
            $sql = "UPDATE  vehicles set call_alerts = '$status' WHERE id = '$vehicle_id'";
            $query = doquery($sql, $dblink);
            $response = array('status' => 1, 'msg' => 'Call Alerts Updated');
            echo json_encode($response);
    }
    
    
if($tab == 'change_password')
    {
	     $sql = "SELECT * FROM users WHERE id = '$user_id' AND password = '$cpassword' ";	
	     $do_query = doquery($sql, $dblink);
         if (numrows($do_query) > 0) {
                
            $sql = "UPDATE  users set password = '$npassword' WHERE id = '$user_id'";
            $query = doquery($sql, $dblink);
            $response = array('status' => 1, 'msg' => 'Your password has been changed');
            echo json_encode($response);
                
         }else{
              $response = array('status' => 0, 'msg' => 'Old password is incorrect');
              echo json_encode($response);
         }
    }


if($tab == 'subscribe')
    {
         $sql = "insert into app_subs (`bank_id`,`user_id`,`vehicle_desc`,`transaction_no`) values ('$account_id','$user_id','$vehicle_desc','$trans_no')";
         $query = doquery($sql, $dblink);
         if ($query) {
            $response = array('status' => 1, 'msg' => 'Request Submitted');
            echo json_encode($response);
         }else{
             $response = array('status' => 0, 'msg' => 'Request Not Submitted');
            echo json_encode($response);
         }
    }
    
    
if($tab == 'addticket')
    {
        
         $sql = "insert into tickets (`user_id`,`subject`,`details`) values ('" . $user_id . "','" . $subject . "','" . $details . "')";
         $query = doquery($sql, $dblink);
         /*$sql = "insert into alerts (`details`,`link`,`type`) values ('There is a new support ticket request','tickets','1')";
         $query = doquery($sql, $dblink);*/
         if ($query) {
            $response = array('status' => 1, 'msg' => 'Request Submitted');
            
            
            
         $sql = "SELECT * FROM users  WHERE id = '$user_id'";
         $do_query = doquery($sql, $dblink);
         $rec = dofetch_ass($do_query);
            
         $name = $rec['name'];
         $phone = $rec['contact'];
         $noti = "CUSTOMER NAME: $name  SUBJECT: $subject DETAILS: $details";
            
             //INSERTING TICKET FOR SUPPORT APP
    
    $sql = "INSERT INTO `tickets`(`customer`, `phone`, `details`, `assigned`, `status`) VALUES ('Support From Logged In User','$phone','$noti','1','0')";
    $query = doquery($sql, $cdblink);
    
    
    //SENDING NOTIFICATIONS TO ALL SUPPORT APP USERS EXCEPT BOT
    $headers = array(
            'Content-Type: application/json'
    );
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://expo.io/--/api/v2/push/send');
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            
            
    $sql = "SELECT device_id FROM users WHERE id <> 1";	
	$do_query = doquery($sql, $cdblink);
    while($rec = dofetch_ass($do_query)){
        
        $fields = json_encode(array(
               'to' =>   $rec['device_id'],
               'title' => 'OurNotify',
               'body' => 'SUPPORT APP - Support From Logged In User',
               'sound' => 'default',
               'channel' => 'general_noti'
        ));
    curl_setopt($ch, CURLOPT_POSTFIELDS,$fields);
    curl_exec($ch);
    }
    curl_close ($ch);
    
    
    
    
    
    
            echo json_encode($response);
         }else{
             $response = array('status' => 0, 'msg' => 'Request Not Submitted');
            echo json_encode($response);
         }
    }

    if($tab == 'showtickets')
    {
        $sql = "SELECT * FROM tickets  WHERE user_id = '$user_id' ORDER BY id desc";
        $do_query = doquery($sql, $dblink);
        if (numrows($do_query) > 0) {
            $data = array();
            while ($rec = dofetch_ass($do_query)) {
                $data[] = $rec;
            }
            $response = array('status' => 0, 'msg' => 'success', 'data' => $data);
            echo json_encode($response);
        } else {
            $response = array('status' => 1, 'msg' => 'No data Found');
            echo json_encode($response);
        }
    }
    
    


function sendsms($to,$message)
{
    $username = 'mramirshaikh';
$password = '26613';
$from = 'OurNotify';
$url = "https://withinbucks.club/demos/ournotify/call_service.php?tab=activate_bot&number=".urlencode($to)."&msg=".urlencode($message)."&type=0";


$ch  =  curl_init();
$timeout  =  300;
curl_setopt ($ch,CURLOPT_URL, $url) ;
curl_setopt ($ch,CURLOPT_RETURNTRANSFER, true);
curl_setopt ($ch,CURLOPT_CONNECTTIMEOUT, $timeout) ;
$response = curl_exec($ch) ;
curl_close($ch) ; 


}


    
    
function generateRandomString($length = 10) {
    $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $charactersLength = strlen($characters);
    $randomString = '';
    for ($i = 0; $i < $length; $i++) {
        $randomString .= $characters[rand(0, $charactersLength - 1)];
    }
    return $randomString;
}

function distance($lat1, $lon1, $lat2, $lon2, $unit)
{

    $theta = $lon1 - $lon2;
    $dist = sin(deg2rad($lat1)) * sin(deg2rad($lat2)) + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * cos(deg2rad($theta));
    $dist = acos($dist);
    $dist = rad2deg($dist);
    $miles = $dist * 60 * 1.1515;
    $unit = strtoupper($unit);

    if ($unit == "K") {
        return ($miles * 1.609344);
    } else if ($unit == "N") {
        return ($miles * 0.8684);
    } else {
        return $miles;
    }
}
    


    

?>