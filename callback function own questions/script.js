//question 1 
function showMessage(msg,cb){
   console.log("Message Me");
   setTimeout(()=>{
    console.log("Message Aaraha hai");
    
        cb();
    },1000)
}
showMessage("Shreya",function(){
  console.log("Are you a coder?");
  
});

//question2
 function add(a,b,cb){
   setTimeout(()=>{
    cb(a+b);
   },2000)
 }
 add(5,34,function(result){
   console.log("results:",result);
   
 })

 //question 3
 function displayAfterDelay(text,cb){
    setTimeout(()=>{
        console.log("Hello,How r u? How was your day");
        cb()
    },2000)

 }
 displayAfterDelay("Whatsup",function(){
    console.log("Text Printed");
    
 })

 //question 4
 function notifyUser(user,cb){
  setTimeout(()=>{
    console.log("hello" +user);
    cb()
  },1500)
 }
 notifyUser("Sakshi",function(){
    console.log("User is Happy");
    
 })
 //question 5
 function multiply(a,b,cb){
    setTimeout(()=>{
        cb(a*b)
    },6000)
 }
 multiply(2,68,function(result){
    console.log("result:",result);
    
 })
 //function 6
 function subtracts(a,b,cb){
    setTimeout(()=>{
        cb(a-b)
    },8000)
 }
 subtracts(56,20,function(answer){
    console.log("minus:",answer);
    
 })

 //question 7
 function checkNumber(num,cb){
    setTimeout(()=>{
      if(num%2 === 0){
        cb("even");
        }
        else{
             cb("odd");
        }
        
       
    },3000)
 }
 checkNumber(20,function(checkit){
    console.log("NumberPlay:",checkit);
    
 })
 //question8
 function checkPositive(num,cb){
    setTimeout(()=>{
      if(num>0){
        cb("positive")
      }
      else if(num<0){
        cb("Negative")
      }
      else{
        cb("zero")
      }
    },6000)
 }
 checkPositive(-45,function(check){
    console.log("p&n:",check);
    
 })

 //question 9
 function checkAge(age,cb){
    setTimeout(()=>{
        if(age>=18){
            cb("adult")
        }
        else if(age<18){
          cb("minor")
        }
        else{"born baby"}
    },6000)
 }
 checkAge(15,function(age){
    console.log("what's the age:",age);
    
 })
 //question 10
 function processArray(arr,cb){
    arr.forEach((element) => {
    cb(element);
  });
 }
 processArray([40,20,30],function(item){
    console.log("Number:",item);
    
 }) 
 //question 11
 function printNames(names,cb){
    names.forEach((name)=>{
        cb(name)
    })
 }
 printNames(["Ram","Sita","Geeta","Radha"],function(naam){
    console.log("Own name:",naam);
    
 })
 //question 12
 function applyDiscount(prices,cb){
    prices.forEach((price)=>{
        cb(price)
    })
 }
 applyDiscount(["10%","20%","100%"],function(disc){
    console.log("Discounted Price:" ,disc);
    
 })
 //question 13

 function getUser(id,cb){
    setTimeout(()=>{
        cb({id,username:"coder"})
    },2000)
 }
 getUser(103,function(data){
    console.log(data);
    
 })
 //question 14
 function getProducts(model,cb){
    setTimeout(()=>{
        cb({model,name:"MacBook",price:55000})
    },3000)
 }
 getProducts(1065, function(product){
    console.log(product);
})
//question 15
function getCity(code,cb){
    setTimeout(()=>{
     cb({code,city:"Mumbai",country:"India"})
    },1000)
}
getCity(456213 ,function(city){
    console.log(city);
    
})