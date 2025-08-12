/*function signature/sample */
function  validContact( contact ) {
          const str = String(contact);
        if (typeof contact !== 'string'){
            return 'invalid'
        }
          const numberCheck = /^01\d{9}$/;
          return numberCheck.test(str);
}
