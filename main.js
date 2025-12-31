// =================== BASIC SETUP ===================
document.body.innerHTML = '';
document.body.style.margin = '0';
document.body.style.fontFamily = 'Arial, sans-serif';
document.body.style.backgroundColor = '#E0F7FA';

// ================= HEADER =================
const header = document.createElement('header');
header.textContent = 'My JavaScript Website';
header.style.cssText = 'background: #0288D1; color: #ffffff; padding: 15px; font-size: 24px; text-align: center;';
document.body.appendChild(header);

// ================= TOP NAV (Single Row) =================
const navTop = document.createElement('nav');
navTop.style.cssText = 'background: #B3E5FC; display: flex; justify-content: center; gap: 20px; padding: 12px 0; font-weight: 600;';

const pages = ['HOME', 'SERVICE', 'ABOUT US', 'CONTACT US'];
const sections = {};
const navTopLinks = [];

pages.forEach(page => {
  const link = document.createElement('a');
  link.href = '#';
  link.textContent = page;
  link.style.cssText = 'color: #01579B; text-decoration: none; padding: 6px 14px; border-radius: 4px; cursor: pointer; transition: background 0.3s;';
  link.onmouseover = () => link.style.background = '#0288D1';
  link.onmouseout = () => link.style.background = 'transparent';
  navTop.appendChild(link);
  navTopLinks.push(link);
});
document.body.appendChild(navTop);

// ================= SIDE NAV =================
// Hadda waxaan ka saaray side nav, maadaama navTop uu hal row yahay

// ================= MAIN =================
const main = document.createElement('main');
header.offsetHeight + navTop.offsetHeightpx;
document.body.appendChild(main);

// ================= SECTIONS =================
// -------- HOME --------
const homeSection = document.createElement('section');
homeSection.innerHTML = '<h2 style="color: #01579B; font-size: 28px;">Welcome to Home Page</h2>';
sections.home = homeSection;

// -------- SERVICE --------
const serviceSection = document.createElement('section');
serviceSection.style.display = 'none';

const serviceTitle = document.createElement('h2');
serviceTitle.textContent = 'Chapters Example';
serviceTitle.style.color = '#0277BD';
serviceTitle.style.marginBottom = '12px';
serviceSection.appendChild(serviceTitle);

const chapters = [
  { id: 7, name: 'Arrays' },
  { id: 8, name: 'Functions' },
  { id: 9, name: 'Loops' }
];

chapters.forEach(ch => {
  const b = document.createElement('button');
  b.textContent = 'Chapter ' + ch.id + ' ' + ch.name;
  b.style.margin = '5px';
  b.style.background = '#B3E5FC';
  b.style.border = '1px solid #0288D1';
  b.style.color = '#01579B';
  b.style.cursor = 'pointer';
  b.onclick = () => showChapter(ch.id);
  serviceSection.appendChild(b);
});

const ex = document.createElement('div');
ex.id = 'examples';
ex.style.marginTop = '15px';
serviceSection.appendChild(ex);
sections.service = serviceSection;

// -------- ABOUT US --------
const aboutSection = document.createElement('section');
aboutSection.style.display = 'none';
aboutSection.innerHTML = `
  <h2 style="color: #01579B; font-size: 28px; text-align: center; margin-bottom: 20px;">Student Information</h2>
  <div style="display: flex; justify-content: center;">
    <div style="background: white; border: 1px solid #0288D1; border-radius: 10px; padding: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); max-width: 400px; text-align: center;">
      <img src="rakia.jpeg" alt="Profile Photo" style="width: 150px; height: 150px; border-radius: 50%; object-fit: cover; margin-bottom: 15px; border: 3px solid #B3E5FC;">
      <p style="margin: 10px 0;"><strong>Name:</strong> Rukia Garaad Faarah</p>
      <p style="margin: 10px 0;"><strong>ID:</strong> C6240137</p>
      <p style="margin: 10px 0;"><strong>Subject:</strong> JavaScript Code</p>
      <p style="margin: 10px 0;"><strong>Teacher:</strong> Jamilla Hassan Mohamett</p>
      <p style="margin: 10px 0;"><strong>Date:</strong> 30/dec/2025</p>
      <p style="margin: 10px 0;"><strong>Email:</strong> rakiagaraad@gmail.com</p>
      <p style="margin: 10px 0;"><strong>Phone:</strong> 61 4770388</p>
      <p style="margin: 10px 0;"><strong>Website:</strong> <a href="https://abayabuth.com/" style="color: #0288D1; text-decoration: none;">https://abayabuth.com/</a></p>
    </div>
  </div>
  <div style="text-align: center; margin-top: 20px; font-weight: bold; color: #01579B;">JUST University</div>
`;
sections['about us'] = aboutSection;

// -------- CONTACT US --------
const contactSection = document.createElement("section");
contactSection.style.display = "none";

const contactTitle = document.createElement("h2");
contactTitle.textContent = "Contact Us";
contactTitle.style.color = "#800020";
contactSection.appendChild(contactTitle);

const form = document.createElement("form");
form.style.cssText = `
  display:flex;
  flex-direction:column;
  width:350px;
  gap:12px;
  margin-top:12px;
`;

const fields = [
  { placeholder: "Full Name", type: "text" },
  { placeholder: "User Name", type: "text" },
  { placeholder: "Password", type: "password" },
  { placeholder: "Email", type: "email" }
];

fields.forEach(f => {
  const input = document.createElement("input");
  input.type = f.type;
  input.placeholder = f.placeholder;
  input.required = true;
  input.style.cssText = `
    padding:8px;
    border:1px solid #FFC0CB;
    border-radius:4px;
    color:#800020;
  `;
  form.appendChild(input);
});

// Message textarea
const textarea = document.createElement("textarea");
textarea.placeholder = "Your message";
textarea.required = true;
textarea.rows = 5;
textarea.style.cssText = `
  padding:8px;
  border:1px solid #FFC0CB;
  border-radius:4px;
  color:#800020;
`;
form.appendChild(textarea);

// Submit button
const btn = document.createElement("button");
btn.textContent = "Submit";
btn.type = "submit";
btn.style.cssText = `
  padding:10px;
  background:#FFC0CB;
  border:none;
  color:#800020;
  font-size:18px;
  cursor:pointer;
`;
form.appendChild(btn);

// Form submit event
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Form submitted successfully!");
  form.reset();
});

contactSection.appendChild(form);

// Add to sections object
sections["contact us"] = contactSection;

// ================= APPEND SECTIONS =================
Object.values(sections).forEach(sec => main.appendChild(sec));

// ================= CHAPTER EXAMPLES =================
function showChapter(ch) {
  const div = document.getElementById('examples');
  div.innerHTML = '';

  const h = document.createElement('h3');
  const labels = { 7: 'Arrays', 8: 'Functions', 9: 'Loops' };
  h.textContent = 'Chapter ' + ch + ' – ' + labels[ch];
  h.style.color = '#0288D1';
  div.appendChild(h);

  if (ch === 7) {
    example(div, 'Create Array', "let fruits = ['Apple','Banana','Cherry']");
    example(div, 'Access Element', "fruits[1]");
    example(div, 'Add Element', "fruits.push('Mango')");
    example(div, 'Remove Element', "fruits.pop()");
    example(div, 'Array Length', "fruits.length");
  }

  if (ch === 8) {
    example(div, 'Function Declaration', "function greet(){console.log('Hi')}");
    example(div, 'Function Expression', "const sum = function(a,b){return a+b}");
    example(div, 'Arrow Function', "const add = (a,b)=>a+b");
    example(div, 'Return Value', "function double(x){return x*2}");
  }

  if (ch === 9) {
    example(div, 'For Loop', "for(let i=0;i<5;i++)console.log(i)");
    example(div, 'While Loop', "let i=0; while(i<5){i++}");
    example(div, 'Do While', "let i=0; do{i++}while(i<5)");
    example(div, 'For..of', "for(let item of fruits)console.log(item)");
  }
}

function example(parent, title, text) {
  const box = document.createElement('div');
  box.style.cssText = 'background: white; padding: 10px; margin: 8px 0; border-radius: 5px; border: 1px solid #0288D1;';
  const h = document.createElement('strong');
  h.textContent = title;
  h.style.color = '#01579B';
  box.appendChild(h);
  const p = document.createElement('p');
  p.textContent = text;
  p.style.fontFamily = 'monospace';
  p.style.fontSize = '14px';
  box.appendChild(p);
  parent.appendChild(box);
}


// ================= NAV LOGIC =================
function showSection(key) {
  const normKey = key.toLowerCase().trim();
  Object.entries(sections).forEach(([k, s]) => {
    s.style.display = (k === normKey) ? 'block' : 'none';
  });
}

navTopLinks.forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    showSection(link.textContent);
  };
});

// Default section
showSection('home');

// ================= FOOTER =================
const footer = document.createElement('footer');
footer.textContent = 'Prepared by Rakia';
footer.style.cssText = 'padding: 15px; background: #01579B; color: #B3E5FC; text-align: center;';
document.body.appendChild(footer);