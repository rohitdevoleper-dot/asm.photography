// Enquiry modal behaviour
document.addEventListener('DOMContentLoaded', function(){
  const enquireBtn = document.getElementById('enquireBtn');
  const overlay = document.getElementById('enquiryOverlay');
  const enqClose = document.getElementById('enqClose');
  const verifyBtn = document.getElementById('verifyBtn');
  const otpInput = document.getElementById('otpInput');
  const enquiryForm = document.getElementById('enquiryForm');

  if (!enquireBtn || !overlay) return;

  function openEnquiry(){
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    setTimeout(()=> overlay.querySelector('input[name="couple"]')?.focus(), 120);
  }
  function closeEnquiry(){
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  enquireBtn.addEventListener('click', function(e){ e.preventDefault(); openEnquiry(); });
  if (enqClose) enqClose.addEventListener('click', closeEnquiry);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) closeEnquiry(); });

  // Fake verify flow: clicking verify enables OTP input and simulates sending an OTP
  if (verifyBtn && otpInput){
    verifyBtn.addEventListener('click', function(){
      verifyBtn.textContent = 'Sent';
      verifyBtn.disabled = true;
      otpInput.removeAttribute('disabled');
      otpInput.focus();
      // store fake code (in real app, send from server)
      overlay.dataset.__fakeOtp = '1234';
      setTimeout(()=>{ verifyBtn.textContent = 'Verify'; verifyBtn.disabled = false; }, 3000);
    });
  }

  if (enquiryForm){
    enquiryForm.addEventListener('submit', function(e){
      e.preventDefault();
      // basic validation
      const email = enquiryForm.querySelector('input[name="email"]').value.trim();
      const phone = enquiryForm.querySelector('input[name="phone"]').value.trim();
      if (!email || !phone){
        alert('Please provide phone and email');
        return;
      }
      // OTP check if present
      const otpVal = enquiryForm.querySelector('input[name="otp"]')?.value.trim();
      if (overlay.dataset.__fakeOtp && otpVal !== overlay.dataset.__fakeOtp){
        alert('Invalid OTP. Try 1234 for demo');
        return;
      }

      // simulate submission
      enquiryForm.querySelectorAll('input,select,textarea,button').forEach(i=>i.disabled=true);
      setTimeout(()=>{
        alert('Thanks — your enquiry has been submitted. We will contact you soon.');
        enquiryForm.reset();
        enquiryForm.querySelectorAll('input,select,textarea,button').forEach(i=>i.disabled=false);
        closeEnquiry();
      }, 900);
    });
  }
});
