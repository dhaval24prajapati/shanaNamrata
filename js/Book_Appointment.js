function contact_num_valid(evt) {
    var theEvent = evt || window.event;
    if (theEvent.type === 'paste') {
        key = event.clipboardData.getData('text/plain');
    } else {
        var key = theEvent.keyCode || theEvent.which;
        key = String.fromCharCode(key);
    }
    var count = (evt.target.value.match(/\+/g) || []).length;
    if (count < 2 && key == '+') {
        evt.target.value = evt.target.value.replace(/\+/g, "");
        evt.target.value = '+' + evt.target.value;
        theEvent.returnValue = false;
        if (theEvent.preventDefault) theEvent.preventDefault();
        return false;
    }
    var regex = /[+0-9]|\./;
    if (!regex.test(key)) {
        theEvent.returnValue = false;
        if (theEvent.preventDefault) theEvent.preventDefault();
    }
}
jQuery("#Book_Appointment").submit(function(e) {
jQuery(this).find('input[type="password"],input[type="text"],input[type="number"],input[type="tel"],input[type="email"],textarea').each(function(){jQuery(this).val($.trim(jQuery(this).val()));})
function valid_contact()
{	
	var name=document.querySelector('#Book_Appointment #name');
    var contact_no=document.querySelector('#Book_Appointment #contact_no');
	var email=document.querySelector('#Book_Appointment #email');

	if(name.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Enter Name.';
		name.style.borderColor="red";
		name.focus();
		return false;
	}
	else{name.style.borderColor=""}
	var digit = name.value;
	var alpha = /^[a-zA-Z-,]+(\s{0,1}[a-zA-Z-, ])+(\s{0,1}[a-zA-Z-, ])*$/;
	if(!alpha.test(digit)) {
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Invalid Name: ' + name.value;
		name.style.borderColor="red";		
		name.value = '';
		name.focus();
		return false;
	}
	else{name.style.borderColor=""}
    if(contact_no.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Enter Phone No.';
		contact_no.style.borderColor="red";
		contact_no.focus();
		return false;
	}else{contact_no.style.borderColor=""}
	var c_mobile = contact_no.value.replace(/\+/g,'');
	var c_pattern = /^(?!(\d)\1+\b|1234567890)\d{10,}$/;
	if (!c_pattern.test(c_mobile)) {
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Invalid Phone No.: ' + contact_no.value;
		contact_no.style.borderColor="red";
		contact_no.value = '';
        contact_no.focus();
		return false;
	}else{contact_no.style.borderColor=""}
	if(email.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Enter Email ID.';
		email.style.borderColor="red";
		email.focus();
		return false;
	}else{email.style.borderColor=""}
	var c_reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
	var c_address = email.value;
	if(c_reg.test(c_address) == false) {
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Invalid Email ID: ' + email.value;
		email.style.borderColor="red";
		email.value = '';
		email.focus();
		return false;
	}
	else{email.style.borderColor=""}
    var position=document.querySelector('#Book_Appointment #position');	
	if(position.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Select Services';
		position.style.borderColor="red";
		position.focus();
		return false;
	}else{position.style.borderColor=""}
	
	
	
	
	
	var datepicker2=document.querySelector('#Book_Appointment #datepicker2');	
	if(datepicker2.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Enter your Appointment From.';
		datepicker2.style.borderColor="red";
		datepicker2.focus();
		return false;
	}else{datepicker2.style.borderColor=""}


	var datepicker=document.querySelector('#Book_Appointment #datepicker');	
	if(datepicker.value=='')
	{
		document.querySelector('#Book_Appointment #error_data').innerHTML = '* Please Enter your Appointment To.';
		datepicker.style.borderColor="red";
		datepicker.focus();
		return false;
	}else{datepicker.style.borderColor=""}
	




	document.querySelector('#Book_Appointment #error_data').innerHTML = '';
	return true;
}
	if(valid_contact()==true){document.querySelector('#Book_Appointment #form_process').style.visibility="visible";jQuery(this).find('[type="submit"]').prop('disabled', true);//.fadeOut('slow');
		var form_url = jQuery("#Book_Appointment").attr('action'); // the script where you handle the form input.	
		$.ajax({
			   type: "POST",
			   url: form_url,
			   data: jQuery("#Book_Appointment").serialize(), // serializes the form's elements.
			   success: function(data)
			   {
				   jQuery("#Book_Appointment").empty();
				   jQuery("#Book_Appointment").html(data); // show response from the php script.
			   },
			   error: function(data)
			   {
				   jQuery("#Book_Appointment").empty();
				   jQuery("#Book_Appointment").html("<div class='alert alert-danger'>Sorry! Some Technical issue occured. Please try again after sometime.</div>"); // show response from the php script.
			   }
			 });
	
			e.preventDefault();
	}
	else{e.preventDefault();}
});