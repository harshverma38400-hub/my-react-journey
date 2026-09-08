
import  Image  from './Image';   // {Image}
import Name from  './Name';
function DogCart( props){

   
    return(
       
     <div>
        <Name>
        <h1>{props.name}</h1> 
        </Name>
        

        <Image src={props.image}/>
     </div>
    );
}
    export default DogCart;
