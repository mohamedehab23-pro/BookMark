var siteNameInput=document.getElementById('siteName');
var siteUrlInput=document.getElementById('siteURL');
var siteDisplay=document.getElementById('siteDisplay');
var submitNotCorrect=document.getElementById('notCorrect');
var deleteBtn=document.getElementById('deleteBtn');
var visitBtn=document.getElementById('visitBtn');
var submitBtn=document.getElementById('submitBtn');
var modal1 = new bootstrap.Modal(document.getElementById('exampleModal'));
var siteList;
if(localStorage.getItem('sites')!=null){
 siteList=JSON.parse(localStorage.getItem('sites'));
displaySite();
}else{
 siteList=[];
}

//  add site & validation func///////////////////////////////
function validateSite(){
    var regex=/^\w{3,16}$/
    var regex1=/^(https:\/\/|https:\/\/www.|http:\/\/|http:\/\/www.)[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,5}(:[0-9]{1,5})?(\/.*)?$/ 
    if(regex.test(siteNameInput.value) && regex1.test(siteUrlInput.value)){
        addSite(); 
siteNameInput.classList.remove('is-valid');
 siteUrlInput.classList.remove('is-valid');

    }
    else{  
   modal1.show();
    
    }
}
//validate site name func//////////////////////////////
function validateSiteInput(){
     var regex=/^\w{3,16}$/
if(regex.test(siteNameInput.value)){
siteNameInput.classList.add('is-valid');
siteNameInput.classList.remove('is-invalid')

}
else{
siteNameInput.classList.remove('is-valid');
siteNameInput.classList.add('is-invalid')
}
}

//validate site url func//////////////////////////////

function validateUrlInput(){
var regex=/^(https:\/\/|https:\/\/www.|http:\/\/|http:\/\/www.)[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,5}(:[0-9]{1,5})?(\/.*)?$/ 

if(regex.test(siteUrlInput.value)){
siteUrlInput.classList.add('is-valid');
siteUrlInput.classList.remove('is-invalid')

}
else{
siteUrlInput.classList.remove('is-valid');
siteUrlInput.classList.add('is-invalid')
}
}





//add site func/////////////////////////////////////////
function addSite(){
    var site={
        name:siteNameInput.value,
        url:siteUrlInput.value
    }
    siteList.push(site);
    console.log(siteList);
     displaySite();
    localStorage.setItem('sites',JSON.stringify(siteList))
       clearForm();
    }

//clear form func///////////////////////////
function clearForm(){
    siteNameInput.value=null;
    siteUrlInput.value=null;
}
//display func//////////////////////////
function displaySite(){
    var booox='';
    for(var i=0; i<siteList.length;i++){
booox+=` <tr class="border-bottom ">
    
      <td colspan="2"><p class="fw-semibold">${i+1}</p></td>
      <td colspan="1"> <p class="fw-semibold ">${siteList[i].name}</p></td>
      <td colspan="2">
<button id="visitBtn" onclick="visitSiteBtn(${i})"  class="btn  visit"><a href="${siteList[i].url}" target="_blank"><i class="fa-regular fa-eye "></i><span> visit</span></a></button>
      </td>
      <td colspan="1">
<button id="deleteBtn" onclick="deleteDiv(${i})" class="btn  delete"><i class="fa-regular fa-trash-can"></i><span> delete</span></button>
      </td>
    </tr>`

    }
    
  siteDisplay.innerHTML=booox;
    
}
//delete func//////////////////////////////////////////
function deleteDiv (deleteIndex){
    console.log(deleteIndex);
    siteList.splice(deleteIndex,1);
    localStorage.setItem('sites',JSON.stringify(siteList));
    displaySite();
}
// visit site func////////////////////////////////////
function visitSiteBtn(visitIndex){
console.log(visitIndex);
console.log(siteList[visitIndex].url);
  var link=visitBtn.getAttribute('href');


}















