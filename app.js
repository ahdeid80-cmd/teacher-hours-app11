let entries = JSON.parse(localStorage.getItem('entries')) || [];

const instituteType = document.getElementById('instituteType');
const instituteName = document.getElementById('instituteName');
const hours = document.getElementById('hours');
const rate = document.getElementById('rate');
const saveEntry = document.getElementById('saveEntry');

const toggleDark = document.getElementById('toggleDark');
const toggleLang = document.getElementById('toggleLang');

let currentLang = 'ar';

function render() {
    const specialTbody = document.querySelector('#specialInstitutes tbody');
    const officialTbody = document.querySelector('#officialInstitutes tbody');
    specialTbody.innerHTML = '';
    officialTbody.innerHTML = '';

    let totalSpecial = 0;
    let totalOfficial = 0;

    entries.forEach(entry => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${entry.name}</td><td>${entry.hours}</td><td>${entry.amount}</td>`;

        if(entry.type === 'special') {
            specialTbody.appendChild(tr);
            totalSpecial += entry.amount;
        } else {
            officialTbody.appendChild(tr);
            totalOfficial += entry.amount;
        }
    });

    document.getElementById('totalSpecial').textContent = currentLang==='ar'? `الإجمالي: ${totalSpecial}` : `Total: ${totalSpecial}`;
    document.getElementById('totalOfficial').textContent = currentLang==='ar'? `الإجمالي: ${totalOfficial}` : `Total: ${totalOfficial}`;
}

saveEntry.addEventListener('click', () => {
    if(!instituteName.value || !hours.value || !rate.value) return alert(currentLang==='ar'? 'الرجاء تعبئة جميع الحقول' : 'Please fill all fields');

    const newEntry = {
        type: instituteType.value,
        name: instituteName.value,
        hours: Number(hours.value),
        amount: Number(hours.value) * Number(rate.value)
    };
    entries.push(newEntry);
    localStorage.setItem('entries', JSON.stringify(entries));
    render();

    instituteName.value = '';
    hours.value = '';
    rate.value = '';
});

toggleDark.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

toggleLang.addEventListener('click', () => {
    if(currentLang==='ar'){
        currentLang='en';
        toggleLang.textContent = 'AR';
        document.getElementById('title').textContent = 'Monthly Hours Calculator';
        document.getElementById('addEntryTitle').textContent = 'Add Institute & Session';
        document.getElementById('labelType').textContent = 'Institute Type:';
        document.getElementById('labelName').textContent = 'Institute Name:';
        document.getElementById('labelHours').textContent = 'Hours:';
        document.getElementById('labelRate').textContent = 'Rate per Hour:';
        document.getElementById('saveEntry').textContent = 'Save';
        document.getElementById('dashboardTitle').textContent = 'Dashboard';
        document.getElementById('specialTitle').textContent = 'Special Institutes';
        document.getElementById('officialTitle').textContent = 'Official Institutes';
    } else {
        currentLang='ar';
        toggleLang.textContent = 'EN';
        document.getElementById('title').textContent = 'حاسب الساعات الشهرية';
        document.getElementById('addEntryTitle').textContent = 'إضافة معهد وحصة';
        document.getElementById('labelType').textContent = 'نوع المعهد:';
        document.getElementById('labelName').textContent = 'اسم المعهد:';
        document.getElementById('labelHours').textContent = 'عدد الساعات:';
        document.getElementById('labelRate').textContent = 'سعر الساعة:';
        document.getElementById('saveEntry').textContent = 'حفظ';
        document.getElementById('dashboardTitle').textContent = 'لوحة التحكم';
        document.getElementById('specialTitle').textContent = 'المعاهد الخاصة';
        document.getElementById('officialTitle').textContent = 'المعاهد الرسمية';
    }
    render();
});

render();

// Register Service Worker
if('serviceWorker' in navigator){
    navigator.serviceWorker.register('service-worker.js');
}
