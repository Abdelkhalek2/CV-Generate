document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('resumeForm');
    const updateButton = form.querySelector('.update-btn');
    const printButton = document.getElementById('printBtn');
    
    // عناصر العرض (Preview Elements)
    const previewName = document.getElementById('preview-name');
    const previewContact = document.getElementById('preview-contact');
    const previewSummary = document.getElementById('preview-summary');
    const expFieldsContainer = document.getElementById('experienceFields');
    const eduFieldsContainer = document.getElementById('educationFields');
    const previewExpList = document.getElementById('preview-experience-list');
    const previewEduList = document.getElementById('preview-education-list');
    
    // أزرار إضافة الحقول
    document.getElementById('addExperience').addEventListener('click', () => addField('experience'));
    document.getElementById('addEducation').addEventListener('click', () => addField('education'));

    // 1. إدارة الحقول الديناميكية (إضافة وحذف)
    function addField(type) {
        const container = type === 'experience' ? expFieldsContainer : eduFieldsContainer;
        const index = container.children.length;

        // إنشاء هيكل الحقول (كل مجموعة حقول في div)
        const fieldDiv = document.createElement('div');
        fieldDiv.classList.add('dynamic-field-group');
        fieldDiv.innerHTML = `
            ${type === 'experience' ? 
                `<input type="text" name="${type}[${index}][title]" placeholder="المسمى الوظيفي" required>` +
                `<input type="text" name="${type}[${index}][company]" placeholder="اسم الشركة" required>` +
                `<input type="text" name="${type}[${index}][dates]" placeholder="السنوات (مثال: 2020 - 2024)" required>` +
                `<textarea name="${type}[${index}][description]" placeholder="المهام والإنجازات (كل سطر إنجاز)" required></textarea>`
                :
                `<input type="text" name="${type}[${index}][degree]" placeholder="المؤهل (بكالوريوس، ماجستير)" required>` +
                `<input type="text" name="${type}[${index}][institution]" placeholder="اسم المؤسسة التعليمية" required>` +
                `<input type="text" name="${type}[${index}][dates]" placeholder="السنوات (مثال: 2016 - 2020)" required>`
            }
            <button type="button" class="remove-btn">➖ إزالة</button>
        `;
        
        // ربط زر الإزالة بالدالة
        fieldDiv.querySelector('.remove-btn').addEventListener('click', () => {
            fieldDiv.remove();
            updatePreview(); // تحديث العرض بعد الإزالة
        });

        container.appendChild(fieldDiv);
    }
    
    // ابدأ بحقل واحد افتراضي عند التحميل
    addField('experience');
    addField('education');

    // 2. دالة تحديث العرض (Preview)
    function updatePreview() {
        // تحديث المعلومات الشخصية
        previewName.textContent = document.getElementById('name').value || 'اسمك هنا';
        previewSummary.textContent = document.getElementById('summary').value || 'اكتب ملخصًا موجزًا عن أهدافك ومهاراتك الرئيسية.';
        
        const email = document.getElementById('email').value || '';
        const phone = document.getElementById('phone').value || '';
        const address = document.getElementById('address').value || '';
        previewContact.textContent = `${email} ${phone ? '| ' + phone : ''} ${address ? '| ' + address : ''}`;
        
        // تحديث الخبرات
        previewExpList.innerHTML = ''; // تفريغ القائمة القديمة
        const expGroups = expFieldsContainer.querySelectorAll('.dynamic-field-group');
        expGroups.forEach(group => {
            const title = group.querySelector('[name*="[title]"]').value;
            const company = group.querySelector('[name*="[company]"]').value;
            const dates = group.querySelector('[name*="[dates]"]').value;
            const description = group.querySelector('[name*="[description]"]').value;

            if (title && company) {
                const itemDiv = document.createElement('div');
                itemDiv.classList.add('job-item');
                
                // تحويل كل سطر في التكست إريا إلى عنصر <li>
                const descriptionList = description.split('\n')
                    .map(line => `<li>${line.trim()}</li>`)
                    .join('');

                itemDiv.innerHTML = `
                    <h3>${title} - ${company}</h3>
                    <p class="dates">${dates}</p>
                    <ul>${descriptionList}</ul>
                `;
                previewExpList.appendChild(itemDiv);
            }
        });
        
        // تحديث التعليم
        previewEduList.innerHTML = ''; // تفريغ القائمة القديمة
        const eduGroups = eduFieldsContainer.querySelectorAll('.dynamic-field-group');
        eduGroups.forEach(group => {
            const degree = group.querySelector('[name*="[degree]"]').value;
            const institution = group.querySelector('[name*="[institution]"]').value;
            const dates = group.querySelector('[name*="[dates]"]').value;

            if (degree && institution) {
                const itemDiv = document.createElement('div');
                itemDiv.classList.add('education-item');
                itemDiv.innerHTML = `
                    <h3>${degree} - ${institution}</h3>
                    <p class="dates">${dates}</p>
                `;
                previewEduList.appendChild(itemDiv);
            }
        });
    }

    // 3. مستمع حدث لزر التحديث
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // منع الإرسال الافتراضي للصفحة
        updatePreview();
    });
    
    // تشغيل التحديث عند التحميل لإظهار المحتوى الافتراضي
    updatePreview(); 
    
    // 4. وظيفة الطباعة (Print Function)
    printButton.addEventListener('click', () => {
        updatePreview(); // للتأكد من أن البيانات الأخيرة معروضة
        window.print(); // تفعيل واجهة الطباعة في المتصفح
    });
});