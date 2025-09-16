// ======= Subjects and Students (hardcoded) =======
const subjects = [
    'Human values and Professional Ethics',
    'Big Data and Hadoop',
    'Introduction to Data Science',
    'Soft Computing',
    'Project',
    'Technical Presentation'
];

const students = [
    { id: '22100BTCSE11669', name: 'PARTH DHOBLE' },
    { id: '22100BTCSE11671', name: 'PARTH PATIDAR' },
    { id: '22100BTCSE11673', name: 'PAWAN NAGAR' },
    { id: '22100BTCSE11674', name: 'PAYAL JAIN' },
    { id: '22100BTCSE11675', name: 'PIYUSH GUPTA' },
    { id: '22100BTCSE11676', name: 'PIYUSH RAYKHERE' },
    { id: '22100BTCSE11678', name: 'PRACHI SHARMA' },
    { id: '22100BTCSE11679', name: 'PRADEEP KUMAVAT' },
    { id: '22100BTCSE11681', name: 'PRAGYA PATIDAR' },
    { id: '22100BTCSE11682', name: 'PRANAY VERMA' },
    { id: '22100BTCSE11683', name: 'PRANJAL BIRLA' },
    { id: '22100BTCSE11684', name: 'PRANJAL GOYAL' },
    { id: '22100BTCSE11685', name: 'PRANJAL KAKRECHA' },
    { id: '22100BTCSE11687', name: 'PRASANNA PATEL' },
    { id: '22100BTCSE11688', name: 'PRATEEK JAIN' },
    { id: '22100BTCSE11689', name: 'PRATHAM RATHORE' },
    { id: '22100BTCSE11690', name: 'PRATHAM SONI' },
    { id: '22100BTCSE11692', name: 'PRATHMESH GURJAR' },
    { id: '22100BTCSE11693', name: 'PRATHVIRAJ GUPTA' },
    { id: '22100BTCSE11694', name: 'PRATIK SARVATE' },
    { id: '22100BTCSE11696', name: 'PREETY MAITY' },
    { id: '22100BTCSE11698', name: 'PRINCE SETHIA' },
    { id: '22100BTCSE11700', name: 'PRIYANSHI SINGH' },
    { id: '22100BTCSE11702', name: 'PRIYANSHU SONANIYA' },
    { id: '22100BTCSE11703', name: 'PRIYANSHU VERMA' },
    { id: '22100BTCSE11704', name: 'PURVI LINGAYAT' },
    { id: '22100BTCSE11705', name: 'PUSHKAR WAGHMODE' },
    { id: '22100BTCSE11706', name: 'PUSHPRAJ SINGH RAJPUT' },
    { id: '22100BTCSE11707', name: 'RADHEY DESHMUKH' },
    { id: '22100BTCSE11708', name: 'RAGHAV LAAD' },
    { id: '22100BTCSE11709', name: 'RAHUL CHOUHAN' },
    { id: '22100BTCSE11711', name: 'RAJESH LODHA' },
    { id: '22100BTCSE11712', name: 'RAJKUMAR PATEL' },
    { id: '22100BTCSE11713', name: 'RAJWARDHAN SINGH' },
    { id: '22100BTCSE11714', name: 'RAJWARDHAN SINGH TOMAR' },
    { id: '22100BTCSE11715', name: 'RAJVEER SINGH RAJPUT' },
    { id: '22100BTCSE11716', name: 'RAKSHA CHOUHAN' },
    { id: '22100BTCSE11717', name: 'RAKSHIT RAJ SINGH CHAUHAN' },
    { id: '22100BTCSE11719', name: 'RASHI JAIN' },
    { id: '22100BTCSE11720', name: 'RHYTHM SHESHA' },
    { id: '22100BTCSE11721', name: 'RICHA TRIPATHI' },
    { id: '22100BTCSE11723', name: 'RISHABH CHOUDHARY' },
    { id: '22100BTCSE11724', name: 'RISHABH MALVIYA' },
    { id: '22100BTCSE11725', name: 'RISHEE SHARMA' },
    { id: '22100BTCSE11726', name: 'RISHI GUPTA' },
    { id: '22100BTCSE11727', name: 'RITIK CHANDRAVANSHI' },
    { id: '22100BTCSE11728', name: 'RITIK PARMAR' },
    { id: '22100BTCSE11729', name: 'RITUNJAY PANCHAL' },
    { id: '22100BTCSE11730', name: 'RIYA RATHORE' },
    { id: '22100BTCSE11731', name: 'ROCHAK JAIN' },
    { id: '22100BTCSE11732', name: 'RONAK PAWAR' },
    { id: '22100BTCSE11734', name: 'RONIT PATEL' },
    { id: '22100BTCSE11735', name: 'RONIT PATEL' },
    { id: '22100BTCSE11736', name: 'RONIT ROY' },
    { id: '22100BTCSE11737', name: 'ROSHAN CHOUDHARY' },
    { id: '22100BTCSE11738', name: 'ROSHAN KUMRAWAT' },
    { id: '22100BTCSE11739', name: 'RUBY KUSHWAH' },
    { id: '22100BTCSE11740', name: 'RUDRA SHARMA' },
    { id: '22100BTCSE11742', name: 'RUPESH PATIDAR' },
    { id: '22100BTCSE11743', name: 'SAAD KHAN' },
    { id: '22100BTCSE11744', name: 'SACHIN MAHESHWARI' },
    { id: '20100BTCSE07526', name: 'ARMAN YADAV' }
];

// ======= UI Rendering =======
const form = document.getElementById('attendanceForm');
const attDateInput = document.getElementById('attDate');
const subjectSelect = document.getElementById('subjectSelect');

// Update statistics
function updateStats() {
    const total = students.length;
    const presentCount = document.querySelectorAll('.present-check:checked').length;
    const absentCount = total - presentCount;
    const attendancePercent = total > 0 ? Math.round((presentCount / total) * 100) : 0;
    
    document.getElementById('totalStudents').textContent = total;
    document.getElementById('presentCount').textContent = presentCount;
    document.getElementById('absentCount').textContent = absentCount;
    document.getElementById('attendancePercent').textContent = `${attendancePercent}%`;
}

// default date = today
attDateInput.valueAsDate = new Date();

// populate subjects
subjects.forEach(s => {
    const opt = document.createElement('option'); 
    opt.value = s; 
    opt.textContent = s; 
    subjectSelect.appendChild(opt);
});

function renderStudentList() {
    form.innerHTML = '';
    students.forEach((s, i) => {
        const row = document.createElement('div');
        row.className = 'student-row';
        row.innerHTML = `
        <div class="student-info">
            <span class="student-id">${s.id}</span>
            <span class="student-name">${s.name}</span>
        </div>
        <div class="attendance-toggle">
            <label class="toggle">
            <input type="checkbox" class="present-check" data-index="${i}" />
            <span class="slider"></span>
            </label>
        </div>
        `;
        form.appendChild(row);
    });
    
    // Add event listeners to checkboxes
    document.querySelectorAll('.present-check').forEach(checkbox => {
        checkbox.addEventListener('change', updateStats);
    });
    
    updateStats();
}

renderStudentList();

document.getElementById('selectAll').addEventListener('click', () => {
    document.querySelectorAll('.present-check').forEach(cb => cb.checked = true);
    updateStats();
});

document.getElementById('deselectAll').addEventListener('click', () => {
    document.querySelectorAll('.present-check').forEach(cb => cb.checked = false);
    updateStats();
});

// CSV download utility
document.getElementById('downloadCsv').addEventListener('click', () => {
    const rows = [['ID','Name','Status']];
    document.querySelectorAll('.student-row').forEach((row, idx) => {
        const id = students[idx].id;
        const name = students[idx].name;
        const status = row.querySelector('.present-check').checked ? 'Present' : 'Absent';
        rows.push([id, name, status]);
    });
    const csvContent = rows.map(r => r.map(item => '"' + String(item).replace(/"/g,'""') + '"').join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); 
    a.href = url; 
    a.download = `attendance_${subjectSelect.value}_${attDateInput.value}.csv`; 
    a.click(); 
    URL.revokeObjectURL(url);
});

// ======= PDF Generation (jsPDF + autotable) =======
document.getElementById('generatePdf').addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'pt', 'a4');

    const dateStr = attDateInput.value ? new Date(attDateInput.value).toLocaleDateString() : new Date().toLocaleDateString();
    const subject = subjectSelect.value;

    // Title area with updated color scheme
    doc.setFillColor(67, 97, 238); // Primary blue
    doc.rect(0, 0, 595, 80, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('ATTENDANCE REPORT', 297, 50, { align: 'center' });
    
    // Add logo/icon
    doc.setFontSize(16);
    doc.text('📊', 40, 50);

    // Information section
    doc.setFillColor(246, 249, 252);
    doc.rect(0, 80, 595, 50, 'F');
    
    doc.setTextColor(33, 37, 41);
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text(`Subject: ${subject}`, 40, 100);
    doc.text(`Date: ${dateStr}`, 400, 100);
    
    const totalStudents = students.length;
    const presentCount = document.querySelectorAll('.present-check:checked').length;
    const attendancePercent = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;
    
    doc.text(`Total: ${totalStudents} students`, 40, 120);
    doc.text(`Present: ${presentCount} (${attendancePercent}%)`, 400, 120);

    // Prepare table data
    const body = [];
    students.forEach((s, idx) => {
        const status = document.querySelectorAll('.present-check')[idx].checked ? 'Present' : 'Absent';
        body.push([s.id, s.name, status]);
    });

    // autoTable with updated color scheme
    doc.autoTable({
        head: [['Student ID', 'Name', 'Status']],
        body: body,
        startY: 150,
        theme: 'grid',
        styles: { 
        fontSize: 10, 
        cellPadding: 6,
        lineColor: [67, 97, 238], // Primary blue for grid lines
        lineWidth: 0.25
        },
        headStyles: { 
        fillColor: [67, 97, 238], // Primary blue
        textColor: 255,
        fontStyle: 'bold'
        },
        alternateRowStyles: { 
        fillColor: [246, 249, 252] // Light blue alternate rows
        },
        columnStyles: { 
        0: { cellWidth: 130 }, 
        1: { cellWidth: 280 }, 
        2: { cellWidth: 80 } 
        },
        didDrawCell: function(data) {
        if (data.section === 'body' && data.column.index === 2) {
            if (data.cell.raw === 'Present') {
            doc.setFillColor(6, 214, 160); // Success green
            doc.setTextColor(255, 255, 255);
            } else {
            doc.setFillColor(239, 71, 111); // Danger red
            doc.setTextColor(255, 255, 255);
            }
            doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height, 'F');
            doc.text(data.cell.raw, data.cell.x + data.cell.width / 2, data.cell.y + data.cell.height / 2 + 3, { align: 'center' });
            return false; // Skip default rendering
        }
        }
    });

    // Summary section
    const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 20 : 150;
    doc.setFillColor(255,255,255); // Light blue with transparency
    doc.rect(40, finalY, 515, 40, 'F');
    
    doc.setTextColor(33,37,41);
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('SUMMARY', 50, finalY + 15);
    
    doc.setFont(undefined, 'normal');
    doc.text(`Total Students: ${totalStudents}`, 50, finalY + 35);
    doc.text(`Present: ${presentCount}`, 150, finalY + 35);
    doc.text(`Absent: ${totalStudents - presentCount}`, 300, finalY + 35);
    doc.text(`Attendance: ${attendancePercent}%`, 420, finalY + 35);

    // Footer
    const generatedOn = new Date().toLocaleString();
    doc.setFontSize(9);
    doc.setTextColor(0,0,0);
    doc.text(`Generated on: ${generatedOn}`, 40, 820);

    const filename = `Attendance_${subject.replace(/\s+/g, '_')}_${attDateInput.value || new Date().toISOString().slice(0,10)}.pdf`;
    doc.save(filename);
});