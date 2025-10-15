console.log("This is the Non blocking simulation module.");
console.log('5 users trailers');

function processImageUpload(user){
    console.log(`Processing image upload for user: ${user}`);
    setTimeout(() =>{
        console.log(`Image upladed ${user}`);
    },2000)
    
    
}
function getFeed(user){
    console.log(`Fetching feed for user: ${user}`);
}

processImageUpload(1)
processImageUpload(2)
getFeed(3)
processImageUpload(4)
getFeed(5)

