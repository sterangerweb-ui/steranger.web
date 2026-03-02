// =======================
// STERANGER PROJECT DATA
// =======================

const projects = [

/* IoT */
{title:"Smart Irrigation System", topic:"iot", price:2500},
{title:"IoT Weather Monitoring", topic:"iot", price:3500},
{title:"Home Automation System", topic:"iot", price:5500},
{title:"Smart Energy Meter", topic:"iot", price:6500},
{title:"WiFi Door Lock", topic:"iot", price:4500},
{title:"Smart Helmet", topic:"iot", price:5000},
{title:"Voice Controlled Home", topic:"iot", price:7000},
{title:"GPS Tracking System", topic:"iot", price:4000},
{title:"Smart Mirror", topic:"iot", price:7000},
{title:"Automatic Plant Watering", topic:"iot", price:2800},

/* Robotics */
{title:"Line Follower Robot", topic:"robotics", price:2200},
{title:"Obstacle Avoiding Robot", topic:"robotics", price:2800},
{title:"Bluetooth Controlled Car", topic:"robotics", price:3200},
{title:"Gesture Control Robot", topic:"robotics", price:6000},
{title:"Fire Fighting Robot", topic:"robotics", price:7500},
{title:"Drone Model", topic:"robotics", price:10000},
{title:"Night Vision Robot", topic:"robotics", price:9000},

/* Security */
{title:"Face Recognition Door Lock", topic:"security", price:8500},
{title:"RFID Attendance System", topic:"security", price:3000},
{title:"Fingerprint Lock System", topic:"security", price:6500},
{title:"Gas Leakage Detector", topic:"security", price:2000},
{title:"Smart CCTV Alert System", topic:"security", price:7000},
{title:"Fire Alarm System", topic:"security", price:2500},

/* Automation */
{title:"Automatic Street Light", topic:"automation", price:2500},
{title:"Smart Parking System", topic:"automation", price:6000},
{title:"Industrial Automation Model", topic:"automation", price:9500},
{title:"Water Level Controller", topic:"automation", price:3000},
{title:"Solar Tracking System", topic:"automation", price:5500},
{title:"Speed Limiter System", topic:"automation", price:6500},
{title:"Smart Traffic Control", topic:"automation", price:8000},

/* Health */
{title:"Heart Rate Monitor", topic:"health", price:3500},
{title:"Temperature Monitoring System", topic:"health", price:2000},
{title:"Smart Health Band", topic:"health", price:5000},
{title:"Patient Monitoring System", topic:"health", price:8000},
{title:"Alcohol Detection System", topic:"health", price:4500},
{title:"Blood Pressure Monitor", topic:"health", price:6000},

/* AI */
{title:"AI Object Detection", topic:"ai", price:9500},
{title:"Face Mask Detection", topic:"ai", price:7000},
{title:"AI Attendance System", topic:"ai", price:8500},
{title:"Emotion Detection System", topic:"ai", price:9000},
{title:"Traffic Sign Recognition", topic:"ai", price:10000},

/* Renewable */
{title:"Solar Inverter Model", topic:"renewable", price:6000},
{title:"Wind Turbine Model", topic:"renewable", price:7500},
{title:"Hybrid Solar-Wind System", topic:"renewable", price:9500},
{title:"Solar Charging Station", topic:"renewable", price:5500},

/* Embedded */
{title:"ARM Temperature System", topic:"embedded", price:5000},
{title:"STM32 Smart Controller", topic:"embedded", price:6500},
{title:"PIC Digital Meter", topic:"embedded", price:4500},

/* Communication */
{title:"GSM Home Control", topic:"communication", price:6000},
{title:"RF Communication", topic:"communication", price:3500},
{title:"LoRa Monitoring", topic:"communication", price:8500},

/* Agriculture */
{title:"Smart Soil Monitoring", topic:"agriculture", price:4000},
{title:"Crop Disease Detection", topic:"agriculture", price:9000},
{title:"Automated Greenhouse", topic:"agriculture", price:9500},

/* Automobile */
{title:"Driver Drowsiness Detection", topic:"automobile", price:10000},
{title:"Vehicle Anti-Theft GPS", topic:"automobile", price:6500},
{title:"Electric Vehicle Model", topic:"automobile", price:8500},

/* Biomedical */
{title:"Glucose Monitoring Model", topic:"biomedical", price:7000},
{title:"Smart Wheelchair", topic:"biomedical", price:10000},
{title:"ECG Monitoring", topic:"biomedical", price:8500},

/* Cloud */
{title:"Cloud Data Logger", topic:"cloud", price:5500},
{title:"Web Smart Meter", topic:"cloud", price:6000},
{title:"IoT Cloud Dashboard", topic:"cloud", price:8000},

/* Industrial */
{title:"Predictive Maintenance", topic:"industrial", price:10000},
{title:"Factory Monitoring", topic:"industrial", price:9000},
{title:"Smart Conveyor System", topic:"industrial", price:8500},

/* Smart City */
{title:"Smart Traffic Light", topic:"smartcity", price:9000},
{title:"Smart Waste Management", topic:"smartcity", price:8000},
{title:"AI Surveillance System", topic:"smartcity", price:10000}

];

// =======================
// DISPLAY PROJECTS
// =======================

function displayProjects() {
    const container = document.getElementById("projectContainer");
    container.innerHTML = "";

    projects.forEach(project => {
        container.innerHTML += `
            <div class="card">
                <h3>${project.title}</h3>
                <p>Topic: ${project.topic.toUpperCase()}</p>
                <p>Price: ₹${project.price}</p>
                <button onclick="addToCart('${project.title}', ${project.price}, '${project.topic}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// =======================
// FILTER FUNCTION
// =======================

function filterProjects() {
    const topicValue = document.getElementById("topicFilter").value;
    const priceValue = document.getElementById("priceFilter").value;
    const container = document.getElementById("projectContainer");

    container.innerHTML = "";

    projects.forEach(project => {

        let topicMatch = (topicValue === "all" || project.topic === topicValue);

        let priceMatch = true;
        if(priceValue === "low") priceMatch = project.price < 4000;
        if(priceValue === "mid") priceMatch = project.price >= 4000 && project.price <= 8000;
        if(priceValue === "high") priceMatch = project.price > 8000;

        if(topicMatch && priceMatch){
            container.innerHTML += `
                <div class="card">
                    <h3>${project.title}</h3>
                    <p>Topic: ${project.topic.toUpperCase()}</p>
                    <p>Price: ₹${project.price}</p>
                    <button onclick="addToCart('${project.title}', ${project.price}, '${project.topic}')">
                        Add to Cart
                    </button>
                </div>
            `;
        }

    });
    function updateCart(){
    let total=0;
    let cartDiv=document.getElementById("cartItems");
    cartDiv.innerHTML="";

    cart.forEach(item=>{
        total+=item.price;
        cartDiv.innerHTML+=`<div>${item.title} - ₹${item.price}</div>`;
    });

    document.getElementById("totalAmount").innerText=total;
    document.getElementById("cartData").value = JSON.stringify(cart);
}

}
