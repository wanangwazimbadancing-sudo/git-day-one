

const cars = [
    
{   
   model:"BMW M4 competetion",
   make:2020,
   color:"white",
   price:180000000,
   seats:2
   },
{
   
  model:"Maclaren 720s Spyder",
  make:2023,
  color:"black",
  price:300000000,
  seats:2
},
{
    
   model:"Mayback SUV",
   make:2019,
   color:"black",
   price:260000000,
   seats:4

}];


// filter method

// const shop_collection = cars.filter(y => y.price > 560000000 || y.model === "Mayback SUV")
//                              .map(e => e.price)
//                             .reduce((a,b)=> console.log(a + b),0);




// for (let i = 0; i < cars.length; i++) {
// cars[i] = {
// ...cars[i],
// type:`${(cars[i].seats > 2)  ? "SUV" :"Sports"}`
// }
    
// }


// ["FIRST", "Svekis", "MIDDLE", "hello World", "LAST"]




// object to array

const newtheList ={test: 'one', score: 55};
const newarry = Object.entries(newtheList);
console.log(newarry);

for(let ki of Object.keys(newtheList)) {
  console.log(newtheList[ki]);
}

// ((a)=>  console.log("wow" + a.trim(" ") ))(" wanangwa ");
// console.log(cars);






const arr = [1,"a",null,undefined];

//---------------------  Array methods ----------------


  //---------  1). push() method
  
  arr.push("added");


  

    //---------  2). pop() method
     arr.pop();



  //---------  3). unshift() method
   arr.unshift("added at start");






//---------  4). shift() method
   arr.shift();






//---------  5). splice() method
   arr.splice(2,1);
   arr.splice(2,0,"little text spliced");





//---------  6). fill() method
   arr.fill("value",1,3); 






//---------  7). copyWithin() method
   arr.copyWithin(3,1,2); 





//---------  8). reverse() method

arr.reverse();




//---------  9). sort() method ------------ sorts array with miltiple data type  in number,null,string,undefined

arr.sort()









//--------------------------- 10). map() method 

     
const map_array= arr.map(e =>{ return e ;});

  //  console.log(map_array); 



  
//--------------------------- 11). filter() method 


const map_filter= arr.filter(e =>  e !== "value" );


  // console.log(map_filter);








const number_arr = [2,3,4,5,6,7,];



//--------------------------- 12). reduce() method 

const reducer_arr = number_arr.reduce((a,b) => {return(a + b)});

// console.log(reducer_arr); 



//--------------------------- 13). forEach() method 



number_arr.forEach( e =>console.log(e**2));




//--------------------------- 14). find() method 

const find = number_arr.find( e =>  e % 2 === 0);

// console.log(find);



//--------------------------- 15). includes() method 


const include_arr = number_arr.includes(2);

// console.log(include_arr);




//--------------------------- 16). indexOf() method 


 console.log(number_arr.indexOf(-9));
 


//--------------------------- 17). some() method 


//  console.log(number_arr.some(e => e === 4));



 //--------------------------- 18). every() method 


//  console.log(number_arr.every(e => e > 0));



//--------------------------- 19). concat() method 

const mixed_arr_concat = arr.concat(number_arr.splice(0,4));

// console.log(mixed_arr_concat);


const mixed_arr_joint = arr.join(number_arr);

console.log(mixed_arr_joint);








      console.log(arr);
