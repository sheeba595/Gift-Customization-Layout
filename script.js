 
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      // Toggle active class
      header.classList.toggle('active');

      // Toggle body
      const body = header.nextElementSibling;
      if (body.style.display === 'block') {
        body.style.display = 'none';
      } else {
        body.style.display = 'block';
      }
    });
  });
 
  
   
let bell=document.getElementById("bell");
let notify=document.getElementById("notification");
 
bell.addEventListener("click",()=>
{
  notify.style.display=notify.style.display==="block"?"none":"block";
});

 function popup() {
  let sign = document.getElementById("notification");

  if (sign.style.display === "none" || sign.style.display === "") {
    sign.style.display = "block";
  } else {
    sign.style.display = "none";
  }
}

const profilePic = document.getElementById('user');
  const dropdown = document.getElementById('profileDropdown');

  profilePic.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.style.display =
      dropdown.style.display === 'block' ? 'none' : 'block';
  });

  document.addEventListener('click', () => {
    dropdown.style.display = 'none';
  });

 

function toggleFilter(header) {
  const currentCard = header.parentElement;
  const allCards = document.querySelectorAll(".filter-card");

  allCards.forEach(card => {
    if (card !== currentCard) {
      card.classList.remove("active");
    }
  });

  currentCard.classList.toggle("active");
}


    
document.addEventListener("DOMContentLoaded", () => {
  const customBtns = document.querySelectorAll(".custom-btn");
  const wrapper = document.querySelector(".form-wrapper");

  customBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      wrapper.classList.toggle("show");

      if (wrapper.classList.contains("show")) {
        wrapper.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});


const uploadBox = document.getElementById("uploadBox");
const imageInput = document.getElementById("imageInput");

uploadBox.addEventListener("click", () => {
  imageInput.click();
});

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadBox.innerHTML = `<img src="${reader.result}" alt="Uploaded Image">`;
  };

  reader.readAsDataURL(file);
});

document.addEventListener("DOMContentLoaded", () => {
  const customBtns = document.querySelectorAll(".custom-btn");
  const formWrapper = document.querySelector(".form-wrapper");

  customBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();           // prevent closing immediately
      formWrapper.classList.add("show"); // show form
      formWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Clicking outside the form hides it
  document.addEventListener("click", (e) => {
    if (!formWrapper.contains(e.target)) {
      formWrapper.classList.remove("show");
    }
  });

  // Prevent clicks inside the form from closing
  formWrapper.addEventListener("click", (e) => e.stopPropagation());
});
const submitBtn = document.getElementById('submit-btn');
const dashboard = document.getElementById('dashboard');
const formWrapper = document.querySelector('.form-wrapper');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Hide form
    formWrapper.classList.remove('show');

    // Show dashboard
    dashboard.style.display = 'block';

    // Stop this click from triggering the document listener
    e.stopPropagation();
});

// Hide dashboard when clicking anywhere outside
document.addEventListener('click', (e) => {
    if (dashboard.style.display === 'block' && !dashboard.contains(e.target)) {
        dashboard.style.display = 'none';
    }
});

// Optional: prevent clicks inside dashboard from closing it
dashboard.addEventListener('click', (e) => {
    e.stopPropagation();
});

   //popup box for register
function popup() {
  const outer = document.getElementById("outer");
  outer.style.display =
    outer.style.display === "block" ? "none" : "block";
}

function popup2() {
  const outer = document.getElementById("signup2");
  outer.style.display =
    outer.style.display === "block" ? "none" : "block";
}

 function signUp() {
    const innerBox = document.getElementById("inner-box");
    const message = document.getElementById("message");

    // Hide the form content
    document.getElementById("signup").style.display = "none";
 
    // Show the message
    message.style.display = "flex"; // flex to center content
    message.textContent = "Logged in successfully!";
message.color="black";
     
    // Auto close popup after 3 seconds (optional)
    setTimeout(() => {
       window.location.href = "./home.html";
    }, 1500);
}
 

function signUp2() {
    const innerBox1 = document.getElementById("inner-box1");
    const message1 = document.getElementById("message1");

    // Hide the form content
    document.getElementById("signup1").style.display = "none";

    // Show the success message
    message1.style.display = "flex"; // flex to center text
    message1.textContent = "Account created successfully!";

 

    // Redirect to home.html after 3 seconds
    setTimeout(() => {
        window.location.href = "./home.html";
    }, 1500);
}

// Attach this function to the Sign Up button
document.getElementById("button-2").addEventListener("click", signUp2);

 
function openSignup() {
  document.getElementById("outer").style.display = "none"; // close login
  document.getElementById("signup2").style.display = "block"; // open signup
}
function backToLogin() {
  document.getElementById("signup2").style.display = "none";
  document.getElementById("outer").style.display = "block";
}

function showProceedBg() {
  document.getElementById("proceed-bg").style.display = "block";

      setTimeout(() => {
        window.location.href = "./download-invoice.html";
    },1000);
}
 

