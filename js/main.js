var fullNameInput = document.getElementById('fullName')
var phoneNumberInput = document.getElementById('phoneNumber')
var emailInput = document.getElementById('emailAddress')
var addressInput = document.getElementById('address')
var GroupInput = document.getElementById('group')
var notesInput = document.getElementById('notes')
var favoriteInput = document.getElementById('isFavorite')
var emergencyInput = document.getElementById('isEmergency')
// var searchWord = document.getElementById('searchInput')


// load time
var Contact=[]
Contact=JSON.parse(localStorage.getItem("Contact")) || []
 display()
 var SubArray =[]
 SubArray=JSON.parse(localStorage.getItem("favoriteArray")) || []
displayFavorite()
var emergencyArray=[]
emergencyArray=JSON.parse(localStorage.getItem("emergencyArray")) || []
displayEmergency()

// validtion

var contactPattern ={
  fullName:/^[a-zA-z ]{2,30}$/,
  phoneNumber:/^(002|\+2)?01[0125][0-9]{8}$/,
 emailAddress:/^[\w]{3,30}@(gmail|yahoo)\.com$/,
  address:/^[a-zA-z 0-9]{2,100}$/,
  group:/^(Family|Friends|Work|School|Other)$/,
  notes:/^[a-zA-z 0-9]{5}$/
}

// function test validtion
var formValid=false
function isVaild(input){
 if(contactPattern[input.id].test(input.value)){
  input.classList.add('is-vaild')
  input.classList.remove('is-invaild')
  input.nextElementSibling.classList.replace('d-block' ,'d-none')
 formValid=true
}else{
  input.classList.add('is-invaild')
  input.classList.remove('is-vaild')
 input.nextElementSibling.classList.replace('d-none','d-block' )

 }
}

// add To Contact
 var staut=''
 var contContact = 0
function AddContact(){
  if(formValid==true){
  if(emergencyInput.checked){
  staut="Emergency"  
}else if(favoriteInput.checked){
   staut="Favorite" 
}else{
    staut="Normal" 
}
    var personInfo={
        name:fullNameInput.value,
        phone:phoneNumberInput.value,
        email:emailInput.value,
        address:addressInput.value,
        Group:GroupInput.value,
        notes:notesInput.value,
        stautObj:staut
 }
 Contact.push(personInfo)
 
 localStorage.setItem("Contact" , JSON.stringify(Contact))
 
 display()
 Clear()
  }else{
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Invalid Values!",
 });
  }

 
}

function display(){
  contContact=Contact.length
  document.getElementById('totalContacts').innerHTML=contContact
    var box =""
    for (let index = 0; index < Contact.length; index++) {
       
    box+=`
 <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div
                    class="contact-avatar bg-primary favorite emergency"
                   
                  >
                    US
                    

                  </div>
                  <div class="contact-info">
                    <h4>${ Contact[index].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${ Contact[index].phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${ Contact[index].email }</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${ Contact[index].address }</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag family">${ Contact[index].Group }</span>
                  <span class="tag emergency">
                    <i class="fas fa-heartbeat"></i> 
                    ${ Contact[index].stautObj }
                  </span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" onclick="callNumber('01012345678')" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" onclick="callNumber('01012345678')"  title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button
                   onclick="addToFavorite(${index})"
                    class="contact-action favorite active"
                    title="Favorite"
                  >
                    <i class="fas fa-star"></i>
                  </button>
                  <button
                     onclick="addToEmergency(${index})"
                    class="contact-action emergency active"
                    title="Emergency"
                  >
                    <i class="fas fa-heart"></i>
                  </button> 
                  <button 
                   onclick="updateItem(${index})"
                  class="contact-action"   type="button"
                    data-bs-toggle="modal"
                     data-bs-target="#addContactModal"

  title="Edit">
                    
                  <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="deleteContact(${index})" class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>

                  </div> 


     `
        
    }
     document.getElementById('rowData').innerHTML=box
}
// add To Favorite
 var countFavorite =0
 
function addToFavorite(index){
 var objSubArray= {
number: Contact[index].phone,
name: Contact[index].name
}
 for(var i =0 ; i< SubArray.length ; i++){
 if(objSubArray.number == SubArray[i].number){
  alert("This content has already been added")
  return
 }
 
 }

SubArray.push(objSubArray)
localStorage.setItem("favoriteArray" ,JSON.stringify(SubArray))
displayFavorite()
}

function displayFavorite(){
  countFavorite =SubArray.length
document.getElementById('favoritesCount').innerHTML=countFavorite
 var cartoona=''
 for(var a =0 ; a <  SubArray.length ; a++){
  cartoona+=`
   <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${SubArray[a].name}</h5>
                    <p>${SubArray[a].number}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div> 
  
  `
 }
document.getElementById('favoritesList').innerHTML= cartoona
}

// add To Emergency

var countEmergency=0
function addToEmergency(index){
  var objemergency={
    number: Contact[index].phone,
name: Contact[index].name
  }
 for(var k =0 ; k< emergencyArray.length ;k++){
 if(objemergency.number ==emergencyArray[k].number){
   alert("This content has already been added")
 return
 }
 }
 emergencyArray.push(objemergency)
 localStorage.setItem("emergencyArray" ,JSON.stringify(emergencyArray))
 displayEmergency()
}


function displayEmergency(){
  countEmergency=emergencyArray.length
  document.getElementById('emergencyCount').innerHTML= countEmergency
  var cartoona =''
  for(var e =0 ; e< emergencyArray.length ;e++){
    cartoona+=`
    <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${emergencyArray[e].name}</h5>
                    <p>${emergencyArray[e].number}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div> 
                `
  }
  document.getElementById('emergencyList').innerHTML= cartoona
}


// delete function
function deleteContact(index){
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {

      // delete items ( Contact , Favorite , Emergency  )

      var phone = Contact[index].phone;
      SubArray = SubArray.filter(function(item){
        return item.number != phone;
      });
      localStorage.setItem("favoriteArray", JSON.stringify(SubArray));
      displayFavorite();
      
      emergencyArray = emergencyArray.filter(function(item){
        return item.number != phone;
      });
      localStorage.setItem("emergencyArray", JSON.stringify(emergencyArray));
      displayEmergency();
      
      Contact.splice(index, 1);
      localStorage.setItem("Contact", JSON.stringify(Contact));
      display();

      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success"
      });
    }
  });
}
// search function
function search(searchWord){
    var box =""
    for (var index = 0; index < Contact.length; index++) {
       
      if(Contact[index].name.toLowerCase().includes(searchWord.toLowerCase()))
    box+=`
 <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div
                    class="contact-avatar bg-primary favorite emergency"
                   
                  >
                    US
                    

                  </div>
                  <div class="contact-info">
                    <h4>${ Contact[index].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${ Contact[index].phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${ Contact[index].email }</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${ Contact[index].address }</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag family">${ Contact[index].Group }</span>
                  <span class="tag emergency">
                    <i class="fas fa-heartbeat"></i> 
                    ${ Contact[index].stautObj }
                  </span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action onclick="callNumber('01012345678')" call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" onclick="callNumber('01012345678')"  title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button
                   onclick="addToFavorite(${index})"
                    class="contact-action favorite active"
                    title="Favorite"
                  >
                    <i class="fas fa-star"></i>
                  </button>
                  <button
                     onclick="addToEmergency(${index})"
                    class="contact-action emergency active"
                    title="Emergency"
                  >
                    <i class="fas fa-heart"></i>
                  </button>
                  <button class="contact-action"
                    id="addContactBtn"
                    data-bs-toggle="modal"
                     data-bs-target="#addContactModal"
                     title="Edit"
                      onclick="updateItem(${index})"
                     >
                      
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="deleteContact(${index})" class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>

                  </div> 


     `
        
    }
     document.getElementById('rowData').innerHTML=box

}

// clear values After Add
 function Clear(){
  fullNameInput.value =''
 phoneNumberInput.value =''
 emailInput.value =''
 addressInput.value =''
 GroupInput.value =""
 notesInput.value =""
 favoriteInput.checked =false
 emergencyInput.checked =false
 }

 var indexItem ;

// update Function
function updateItem(indexContact){
  indexItem=indexContact
document.getElementById('updateContactBtn').style.display='block'
document.getElementById('saveContactBtn').style.display='none'

 fullNameInput.value =Contact[indexContact].name
 phoneNumberInput.value =Contact[indexContact].phone
 emailInput.value =Contact[indexContact].email
 addressInput.value =Contact[indexContact].address
 GroupInput.value =Contact[indexContact].Group
 notesInput.value =Contact[indexContact].notes
 if (Contact[indexContact].stautObj=="Emergency") {
  emergencyInput.checked =true
 favoriteInput.checked=false
 }else  if (Contact[indexContact].stautObj=="Favorite") {
  emergencyInput.checked =false
 favoriteInput.checked=true
 }else{
   emergencyInput.checked =false
 favoriteInput.checked=false
 }
 }
//  function save

function saveUpdate(){
 document.getElementById('updateContactBtn').style.display='none'
document.getElementById('saveContactBtn').style.display='block'

Contact[indexItem].name=fullNameInput.value
 Contact[indexItem].phone=phoneNumberInput.value 
Contact[indexItem].email= emailInput.value 
Contact[indexItem].address = addressInput.value 
Contact[indexItem].Group = GroupInput.value 
Contact[indexItem].notes = notesInput.value 
 if ( emergencyInput.checked ==true) {
  Contact[indexItem].stautObj="Emergency"
 
 }else  if (favoriteInput.checked==true) {
  Contact[indexItem].stautObj="Favorite"
 
 }else{
   Contact[indexItem].stautObj="Normal"
 }
 localStorage.setItem("Contact" , JSON.stringify(Contact))

 display()
 Clear()
}

function callNumber(phone) {
  window.location.href = `tel:${phone}`
}
 