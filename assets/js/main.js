(function(){
  "use strict";

  const header = document.querySelector(".site-header");
  const topBtn = document.querySelector(".back-to-top");

  function onScroll(){
    if(window.scrollY > 150){
      header && header.classList.add("is-sticky");
      topBtn && topBtn.classList.add("show");
    }else{
      header && header.classList.remove("is-sticky");
      topBtn && topBtn.classList.remove("show");
    }
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  document.querySelectorAll(".upload-input").forEach(function(input){
    input.addEventListener("change", function(){
      const label = input.closest("label");
      const nameBox = label ? label.querySelector(".upload-name") : null;
      if(!nameBox) return;
      if(input.files && input.files.length){
        nameBox.textContent = input.files.length + " file(s) selected";
      }else{
        nameBox.textContent = "Upload vehicle photos";
      }
    });
  });

  document.querySelectorAll(".quote-form").forEach(function(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      const alert = form.querySelector(".form-alert");
      if(alert){
        alert.classList.remove("d-none");
        alert.textContent = "Thanks! This front-end form is ready to connect with WPForms, Fluent Forms, Gravity Forms, or Contact Form 7.";
      }
      form.reset();
      const uploadName = form.querySelector(".upload-name");
      if(uploadName) uploadName.textContent = "Upload vehicle photos";
    });
  });
})();
