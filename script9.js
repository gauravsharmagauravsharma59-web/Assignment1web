let myPromise = new Promise(() => {
    let data = "gygyh bhjgbytdc hvhyf";
    if (data) {
        resolve(data);
    } else {
        reject("Error: no data found      ");
    }
});
//console.log(myPromise);
myPromise.then((data) => {
    console.log("Success:", data);
}, (error) => {
    console.log("Error:", error);
});