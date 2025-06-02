
// Add the move-animation class to each image
// const images = document.querySelectorAll('#animated-section img');
// images.forEach(img => {
//     img.classList.add('move-animation');
//     setRandomPosition(img);
// });

// function setRandomPosition(element) {
//     const randomX = Math.random() * window.innerWidth;
//     const randomY = Math.random() * window.innerHeight;
//     element.style.transform = `translate(${randomX}px, ${randomY}px)`;
// }
// Dark Mode Implementation
// Check for user preference in localStorage or system preference
function initializeTheme() {
  // Check if user has previously set a theme preference
  const savedTheme = localStorage.getItem('theme');
  
  // Check system preference if no saved preference
  const prefersDark = window.matchMedia && 
                     window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial dark mode state based on saved preference or system preference
  let isDarkMode = savedTheme === 'dark' || (savedTheme === null && prefersDark);
  
  // Apply the appropriate theme
  applyTheme(isDarkMode);
  
  return isDarkMode;
}

// Apply theme based on dark mode state
function applyTheme(isDark) {
  if (isDark) {
    document.body.classList.add('dark-mode');
    // Get moon and sun icons
    const moonIcon = document.querySelector('.dark-mode-icon');
    const sunIcon = document.querySelector('.light-mode-icon');
    
    // Toggle icon visibility
    if (moonIcon) moonIcon.style.display = 'none';
    if (sunIcon) sunIcon.style.display = 'inline-block';
  } else {
    document.body.classList.remove('dark-mode');
    // Get moon and sun icons
    const moonIcon = document.querySelector('.dark-mode-icon');
    const sunIcon = document.querySelector('.light-mode-icon');
    
    // Toggle icon visibility
    if (moonIcon) moonIcon.style.display = 'inline-block';
    if (sunIcon) sunIcon.style.display = 'none';
  }
}

// Toggle theme function
function toggleTheme(isDark) {
  // Save preference to localStorage
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  
  // Apply the theme
  applyTheme(isDark);
}

// Initialize dark mode state
let dark = initializeTheme();

// Handle theme toggle click
document.querySelector('#nav-list li:last-child').addEventListener('click', function() {
  // Toggle dark mode state
  dark = !dark;
  
  // Apply and save the new theme
  toggleTheme(dark);
})

let test = false;
document.querySelector('.checkbtn').addEventListener('click',function(){
    test = !test
    if(test){
        document.querySelector('#nav-list').style.display="flex";
    }else{
        document.querySelector('#nav-list').style.display="none";
    }
    
  
})
function colorLink() {
  var ul = document.getElementById("nav-list");
  var li = ul.querySelectorAll("li");

  li.forEach((item) => {
    const link = item.querySelector("a");
    if (link) {
      link.addEventListener("click", function (event) {
        // Prevent default anchor behavior
        event.preventDefault();
        
        // Get the target section id from the href attribute
        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          // Smooth scroll to the section
          targetSection.scrollIntoView({
            behavior: 'smooth'
          });
        }

        // Reset color of all links
        li.forEach((liItem) => {
          const liLink = liItem.querySelector("a");
          if (liLink) {
            liLink.style.color = "";
          }
        });

        // Set color of the clicked link
        this.style.color = "red";
      });
    }
  });
}

colorLink();


// Ensure DOM is fully loaded before running script
document.addEventListener("DOMContentLoaded", colorLink);

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
        else{
            entry.target.classList.remove('show');
        }
    })
})

const targets = document.querySelectorAll('.hidden');
targets.forEach((el)=>observer.observe(el));

  (function(){
    emailjs.init("VHBe9lUJD9X3K5fkF");  // Replace with your EmailJS user ID
  })();

document.getElementById("send-btn").addEventListener("click", function (event) {
  event.preventDefault(); // Prevent form from submitting the default way

  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  // Ensure required fields are filled
  if (!name && !email && !message && !phone) {
   

   alert("Please fill the form !!");
  }
    else if(!name.includes(" ")){
      alert("Please enter your FullName");
    }
    else if(!email.includes("@") && !email.includes("gmail.com")){
      alert("Please write the email in the correct format");
    }
    else if(message.length <=20){
      alert("The message required at least 20 characters");
    }
    else if(phone.length <=10){
      alert("The message required must be 10 characters");
    }
  else{

  
  

  // Send email using EmailJS
  emailjs
    .send("service_584kz67", "template_p10j1fq", {
      from_name: name,
      reply_to: email,
      phone_number: phone,
      message: message,
    })
    .then(
      function (response) {
        alert("Message successfully sent to ANAS EN-NAQADI!");
        // Get form values
         document.getElementById("name").value = null;
          document.getElementById("email").value = null;
          document.getElementById("phone").value = null;
           document.getElementById("message").value = null;
      },
      function (error) {
        alert("Failed to send message. Please try again.");
      }
    );}
});
          
// Select all the sections and navigation links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

// Create the IntersectionObserver
const observer2 = new IntersectionObserver(
  (entries) => {
    console.log(sections);
    entries.forEach((entry) => {
      // Select the link corresponding to the section
      const link = document.querySelector(
        `nav ul li a[href="#${entry.target.id}"]`
      );
      console.log("link", link)

      // Add 'active' class if the section is in the viewport, else remove it
      if (entry.isIntersecting) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  },
  { threshold: 0.7 } // Trigger when 70% of the section is visible
);

// Observe each section
sections.forEach((section) => observer2.observe(section));
