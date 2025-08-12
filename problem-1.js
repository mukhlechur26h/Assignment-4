/*function signature/sample */
function calculateVAT( price ) {
    if(typeof price !== 'number') {
        return 'invalid'
    }
    else if(price<0){
        return 'invalid'
    }
    else{
        const vatRate =7.5;
          const vatAmount = price*7.5/100;
          return vatAmount;
    }
          
}

