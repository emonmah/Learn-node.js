console.log("This is the Traditional simulation module.");
console.log('5 users trailers');

function processImageUpload(user){
    console.log(`Processing image upload for user: ${user}`);
    const startTime = Date.now();
    // Simulate image processing delay
    while (Date.now() - startTime < 2000) {}
    console.log(`Image upladed ${user}`);
}
function getFeed(user){
    console.log(`Fetching feed for user: ${user}`);
}

processImageUpload(1)
processImageUpload(2)
getFeed(3)
processImageUpload(4)
getFeed(5)

