import {listGymhall} from "@/api/micowell/gymhall";
import {listFoodCategory} from "@/api/micowell/foodCategory";

let List = {
    GhList:[],
    FcList:[]
}

function GetAllDictionaries (){
    listGymhall().then(response => {
        List.GhList = response.rows;  
    });
    listFoodCategory().then(response =>{
        List.FcList = response.rows;
    })
}
function getGhDict(){
    return List;
}


export default {
    GetAllDictionaries,
    getGhDict
}