function DISPALY(sectionId) {
    switch (sectionId) {
        case 'ABOUT-US':
            document.getElementById("ABOUT-US").style.display = "block";
            document.getElementById("contact-us").style.display = "none";
            break;
        case 'contact-us':
            document.getElementById("ABOUT-US").style.display = "none";
            document.getElementById("contact-us").style.display = "block";
            break;
        
        
        }
        

            
        }