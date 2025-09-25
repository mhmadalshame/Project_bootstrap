


  const showAlertButton = document.getElementById('showAlertButton');
  const centeredAlert = document.getElementById('centeredAlert');


  showAlertButton.addEventListener('click', function() {
    centeredAlert.classList.add('show'); 
    centeredAlert.style.display = 'block'; 
   
  });

  
  const closeAlertButton = document.querySelector('.btn-close');
  closeAlertButton.addEventListener('click', function() {
       
    centeredAlert.style.display = 'none'; 
   
  });




  const showAlertButton1 = document.getElementById('showAlertButton1');
  const centeredAlert1 = document.getElementById('centeredAlert1');


  showAlertButton1.addEventListener('click', function() {
    centeredAlert1.classList.add('show'); 
    centeredAlert1.style.display = 'block'; 
   
  });

  
  const closeAlertButton1 = document.querySelector('.btn-close1');
  closeAlertButton1.addEventListener('click', function() {
       
    centeredAlert1.style.display = 'none'; 
   
  });






const showAlertButton2 = document.getElementById('showAlertButton2');
  const centeredAlert2 = document.getElementById('centeredAlert2');


  showAlertButton2.addEventListener('click', function() {
    centeredAlert2.classList.add('show'); 
    centeredAlert2.style.display = 'block'; 
   
  });

  
  const closeAlertButton2 = document.querySelector('.btn-close2');
  closeAlertButton2.addEventListener('click', function() {
       
    centeredAlert2.style.display = 'none'; 
   
  });



  const showAlertButton3 = document.getElementById('showAlertButton3');
  const centeredAlert3 = document.getElementById('centeredAlert3');


  showAlertButton3.addEventListener('click', function() {
    centeredAlert3.classList.add('show'); 
    centeredAlert3.style.display = 'block'; 
   
  });

  
  const closeAlertButton3 = document.querySelector('.btn-close3');
  closeAlertButton3.addEventListener('click', function() {
       
    centeredAlert3.style.display = 'none'; 
   
  });

// When the progress reaches 100%
localStorage.setItem('progressBarComplete', 'true');

// On page load
window.onload = function() {
    if (localStorage.getItem('progressBarComplete') === 'true') {
      
        document.querySelector('.progress-bar').style.width = '100%';
          document.querySelector('.bar2').style.width = '100%';
            document.querySelector('.bar1').style.width = '100%';
              document.querySelector('.bar3').style.width = '100%';
        // Optionally, remove the item if it's a one-time completion
        // localStorage.removeItem('progressBarComplete');
    }
};