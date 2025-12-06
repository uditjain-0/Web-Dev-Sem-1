function findLongestWord(str) {
    // Write your code here
    // return the result
    let w = str.split(0,1);
    let c = 0
    for(let i=0; i<str.length; i++){
        if(str.charAt(i)!=' '){
            c++;
        }
        else{
            c=0;
        }
        if(c>w.length){
            w = str.slice(i-c+1, i+1);
        }
    }
    return w;
}