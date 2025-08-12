/*function signature/sample */
function  validProposal( person1 , person2 ) {
        if (typeof person1 !== 'object' && typeof person2 !== 'object'){
            return 'invalid'
        }
        const ageDiff= Math.abs(person1.age-person2.age);
          if(person1.gender !== person2.gender && ageDiff <= 7 ){
            return true
          }
          else{
            return false
          }
}
