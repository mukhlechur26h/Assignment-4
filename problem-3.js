/*function signature/sample */
function  willSuccess( marks ) {
        let passCount = 0;
        let failCount = 0;
        if(typeof marks !== 'object'){
            return 'invalid';
        }
          for (const mark of marks){
            if (mark>=50){
                passCount++;
            }
            else
            {
                failCount++;
            }
          }
          return passCount > failCount;
}
