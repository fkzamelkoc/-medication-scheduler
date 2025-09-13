import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, FileDown, Printer } from 'lucide-react';
import { getMedicationOptions, Medication } from '@/data/medications';
import { toast } from 'sonner';

interface MedicationEntry {
  id: string;
  medication: Medication;
  dosage: string;
  timing: string[];
  frequency: string;
  duration: string;
  mealInstructions: string;
  specialInstructions: string;
  remarks: string;
}

const Index = () => {
  const [patientName, setPatientName] = useState('');
  const [medications, setMedications] = useState<MedicationEntry[]>([]);
  const [currentMedication, setCurrentMedication] = useState<{
    selectedMed: Medication | null;
    dosage: string;
    timing: string[];
    frequency: string;
    duration: string;
    mealInstructions: string;
    specialInstructions: string;
    remarks: string;
  }>({
    selectedMed: null,
    dosage: '',
    timing: [],
    frequency: '',
    duration: '',
    mealInstructions: '',
    specialInstructions: '',
    remarks: ''
  });

  const medicationOptions = getMedicationOptions();
  const timingOptions = ['الصباح', 'الظهيرة', 'المساء', 'الليل'];
  const frequencyOptions = ['مرة واحدة يومياً', 'مرتان يومياً', 'ثلاث مرات يومياً', 'أربع مرات يومياً', 'عند الحاجة', 'أسبوعياً', 'يوم بعد يوم'];
  const mealOptions = ['قبل الوجبات', 'مع الوجبات', 'بعد الوجبات', 'على معدة فارغة', 'غير محدد'];

  const handleTimingChange = (timing: string, checked: boolean) => {
    setCurrentMedication(prev => ({
      ...prev,
      timing: checked 
        ? [...prev.timing, timing]
        : prev.timing.filter(t => t !== timing)
    }));
  };

  const addMedication = () => {
    if (!currentMedication.selectedMed || !currentMedication.dosage) {
      toast.error('يرجى اختيار دواء وإدخال الجرعة');
      return;
    }

    const newMedication: MedicationEntry = {
      id: Date.now().toString(),
      medication: currentMedication.selectedMed,
      dosage: currentMedication.dosage,
      timing: currentMedication.timing,
      frequency: currentMedication.frequency,
      duration: currentMedication.duration,
      mealInstructions: currentMedication.mealInstructions,
      specialInstructions: currentMedication.specialInstructions,
      remarks: currentMedication.remarks
    };

    setMedications(prev => [...prev, newMedication]);
    
    // Reset form
    setCurrentMedication({
      selectedMed: null,
      dosage: '',
      timing: [],
      frequency: '',
      duration: '',
      mealInstructions: '',
      specialInstructions: '',
      remarks: ''
    });

    toast.success('تم إضافة الدواء إلى الجدول');
  };

  const removeMedication = (id: string) => {
    setMedications(prev => prev.filter(med => med.id !== id));
    toast.success('تم حذف الدواء من الجدول');
  };

  const generatePDF = async () => {
    if (!patientName || medications.length === 0) {
      toast.error('يرجى إدخال اسم المريض وإضافة دواء واحد على الأقل');
      return;
    }

    try {
      // Dynamic import of jsPDF and autoTable
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();

      // Add Arabic font support
      doc.setLanguage('ar');
      
      // Header with logo area
      doc.setFillColor(41, 128, 185);
      doc.rect(0, 0, 210, 35, 'F');
      
      // Title
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.text('جدول الأدوية', 105, 20, { align: 'center' });
      doc.setFontSize(12);
      doc.text('Medication Schedule', 105, 28, { align: 'center' });
      
      // Patient information box
      doc.setFillColor(245, 245, 245);
      doc.rect(15, 45, 180, 25, 'F');
      doc.setDrawColor(200, 200, 200);
      doc.rect(15, 45, 180, 25, 'S');
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`اسم المريض: ${patientName}`, 25, 55, { align: 'right' });
      doc.text(`Patient Name: ${patientName}`, 25, 55);
      doc.text(`التاريخ: ${new Date().toLocaleDateString('ar-SA')}`, 25, 65, { align: 'right' });
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 25, 65);
      
      // Table headers
      const tableHeaders = [
        'م', 'اسم الدواء', 'الجرعة', 'التوقيت', 'التكرار', 'المدة', 'تعليمات الوجبة', 'تعليمات خاصة', 'ملاحظات'
      ];
      
      // Table data
      const tableData = medications.map((med, index) => [
        (index + 1).toString(),
        med.medication.tradeName,
        med.dosage,
        med.timing.join(', ') || '-',
        med.frequency || '-',
        med.duration || '-',
        med.mealInstructions || '-',
        med.specialInstructions || '-',
        med.remarks || '-'
      ]);
      
      // Create table
      let yPosition = 80;
      const rowHeight = 15;
      const colWidths = [15, 35, 25, 25, 25, 20, 30, 35, 30];
      let xPosition = 15;
      
      // Draw table headers
      doc.setFillColor(52, 152, 219);
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      
      colWidths.forEach((width, i) => {
        doc.rect(xPosition, yPosition, width, rowHeight, 'F');
        doc.rect(xPosition, yPosition, width, rowHeight, 'S');
        doc.text(tableHeaders[i], xPosition + width/2, yPosition + 10, { align: 'center' });
        xPosition += width;
      });
      
      yPosition += rowHeight;
      
      // Draw table rows
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(8);
      
      tableData.forEach((row, rowIndex) => {
        // Alternate row colors
        if (rowIndex % 2 === 0) {
          doc.setFillColor(248, 249, 250);
          doc.rect(15, yPosition, 240, rowHeight, 'F');
        }
        
        xPosition = 15;
        colWidths.forEach((width, colIndex) => {
          doc.rect(xPosition, yPosition, width, rowHeight, 'S');
          
          // Handle text wrapping for long content
          const text = row[colIndex];
          if (text.length > 15 && colIndex > 2) {
            const lines = doc.splitTextToSize(text, width - 4);
            doc.text(lines[0] + (lines.length > 1 ? '...' : ''), xPosition + 2, yPosition + 8);
          } else {
            doc.text(text, xPosition + width/2, yPosition + 8, { align: 'center' });
          }
          xPosition += width;
        });
        
        yPosition += rowHeight;
        
        // Add new page if needed
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
      });
      
      // Footer
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text('تم إنشاء هذا الجدول بواسطة نظام إدارة الأدوية', 105, 280, { align: 'center' });
      doc.text(`تاريخ الطباعة: ${new Date().toLocaleString('ar-SA')}`, 105, 285, { align: 'center' });
      
      doc.save(`جدول_أدوية_${patientName}.pdf`);
      toast.success('تم إنشاء ملف PDF بنجاح');
    } catch (error) {
      toast.error('خطأ في إنشاء ملف PDF');
      console.error('PDF generation error:', error);
    }
  };

  const printSchedule = () => {
    if (!patientName || medications.length === 0) {
      toast.error('يرجى إدخال اسم المريض وإضافة دواء واحد على الأقل');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
        <head>
          <title>جدول الأدوية - ${patientName}</title>
          <meta charset="UTF-8">
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              margin: 20px; 
              direction: rtl;
              background: #f8f9fa;
            }
            .container {
              background: white;
              padding: 30px;
              border-radius: 10px;
              box-shadow: 0 0 20px rgba(0,0,0,0.1);
            }
            .header { 
              text-align: center; 
              margin-bottom: 30px; 
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 20px;
              border-radius: 10px;
            }
            .header h1 { margin: 0; font-size: 28px; }
            .header h2 { margin: 5px 0 0 0; font-size: 16px; opacity: 0.9; }
            .patient-info { 
              margin-bottom: 30px; 
              background: #f8f9fa;
              padding: 15px;
              border-radius: 8px;
              border-right: 4px solid #667eea;
            }
            .patient-info div { margin-bottom: 8px; font-size: 14px; }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
              font-size: 12px;
            }
            th {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 12px 8px;
              text-align: center;
              font-weight: bold;
              border: 1px solid #ddd;
            }
            td {
              padding: 10px 8px;
              border: 1px solid #ddd;
              text-align: center;
              vertical-align: top;
            }
            tr:nth-child(even) { background-color: #f8f9fa; }
            tr:hover { background-color: #e3f2fd; }
            .footer {
              margin-top: 30px;
              text-align: center;
              font-size: 10px;
              color: #666;
              border-top: 1px solid #eee;
              padding-top: 15px;
            }
            @media print { 
              body { margin: 0; background: white; }
              .container { box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>جدول الأدوية</h1>
              <h2>Medication Schedule</h2>
            </div>
            <div class="patient-info">
              <div><strong>اسم المريض:</strong> ${patientName}</div>
              <div><strong>التاريخ:</strong> ${new Date().toLocaleDateString('ar-SA')}</div>
              <div><strong>وقت الطباعة:</strong> ${new Date().toLocaleString('ar-SA')}</div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>م</th>
                  <th>اسم الدواء</th>
                  <th>الاسم العلمي</th>
                  <th>الجرعة</th>
                  <th>التوقيت</th>
                  <th>التكرار</th>
                  <th>المدة</th>
                  <th>تعليمات الوجبة</th>
                  <th>تعليمات خاصة</th>
                  <th>ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                ${medications.map((med, index) => `
                  <tr>
                    <td><strong>${index + 1}</strong></td>
                    <td><strong>${med.medication.tradeName}</strong></td>
                    <td>${med.medication.genericName}</td>
                    <td><strong>${med.dosage}</strong></td>
                    <td>${med.timing.join(', ') || '-'}</td>
                    <td>${med.frequency || '-'}</td>
                    <td>${med.duration || '-'}</td>
                    <td>${med.mealInstructions || '-'}</td>
                    <td>${med.specialInstructions || '-'}</td>
                    <td>${med.remarks || '-'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="footer">
              <div>تم إنشاء هذا الجدول بواسطة نظام إدارة الأدوية</div>
              <div>Generated by Medication Management System</div>
            </div>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">منشئ جدول الأدوية</h1>
          <p className="text-lg text-gray-600">إنشاء جداول شاملة للأدوية للمرضى</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Right Column - Form */}
          <div className="space-y-6">
            {/* Patient Information */}
            <Card>
              <CardHeader>
                <CardTitle>معلومات المريض</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="patientName">اسم المريض *</Label>
                    <Input
                      id="patientName"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="أدخل اسم المريض"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add Medication */}
            <Card>
              <CardHeader>
                <CardTitle>إضافة دواء</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="medication">الدواء *</Label>
                  <Select
                    value={currentMedication.selectedMed?.tradeName || ''}
                    onValueChange={(value) => {
                      const option = medicationOptions.find(opt => opt.value === value);
                      setCurrentMedication(prev => ({
                        ...prev,
                        selectedMed: option?.medication || null
                      }));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الدواء" />
                    </SelectTrigger>
                    <SelectContent>
                      {medicationOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="dosage">الجرعة *</Label>
                  <Input
                    id="dosage"
                    value={currentMedication.dosage}
                    onChange={(e) => setCurrentMedication(prev => ({ ...prev, dosage: e.target.value }))}
                    placeholder="مثال: 10 ملغ، قرص واحد، 5 مل"
                  />
                </div>

                <div>
                  <Label>التوقيت</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {timingOptions.map((timing) => (
                      <label key={timing} className="flex items-center space-x-2 space-x-reverse">
                        <input
                          type="checkbox"
                          checked={currentMedication.timing.includes(timing)}
                          onChange={(e) => handleTimingChange(timing, e.target.checked)}
                          className="rounded"
                        />
                        <span className="text-sm">{timing}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="frequency">التكرار</Label>
                  <Select
                    value={currentMedication.frequency}
                    onValueChange={(value) => setCurrentMedication(prev => ({ ...prev, frequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر التكرار" />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencyOptions.map((freq) => (
                        <SelectItem key={freq} value={freq}>
                          {freq}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="duration">المدة</Label>
                  <Input
                    id="duration"
                    value={currentMedication.duration}
                    onChange={(e) => setCurrentMedication(prev => ({ ...prev, duration: e.target.value }))}
                    placeholder="مثال: 7 أيام، أسبوعين، شهر واحد"
                  />
                </div>

                <div>
                  <Label htmlFor="mealInstructions">تعليمات الوجبة</Label>
                  <Select
                    value={currentMedication.mealInstructions}
                    onValueChange={(value) => setCurrentMedication(prev => ({ ...prev, mealInstructions: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر تعليمات الوجبة" />
                    </SelectTrigger>
                    <SelectContent>
                      {mealOptions.map((meal) => (
                        <SelectItem key={meal} value={meal}>
                          {meal}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="specialInstructions">تعليمات خاصة</Label>
                  <Textarea
                    id="specialInstructions"
                    value={currentMedication.specialInstructions}
                    onChange={(e) => setCurrentMedication(prev => ({ ...prev, specialInstructions: e.target.value }))}
                    placeholder="أي تعليمات خاصة أو تحذيرات"
                    rows={2}
                  />
                </div>

                <div>
                  <Label htmlFor="remarks">ملاحظات</Label>
                  <Textarea
                    id="remarks"
                    value={currentMedication.remarks}
                    onChange={(e) => setCurrentMedication(prev => ({ ...prev, remarks: e.target.value }))}
                    placeholder="ملاحظات أو تعليقات إضافية"
                    rows={2}
                  />
                </div>

                <Button onClick={addMedication} className="w-full">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة دواء
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Left Column - Schedule */}
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>جدول الأدوية</CardTitle>
                <div className="flex space-x-2 space-x-reverse">
                  <Button onClick={generatePDF} variant="outline" size="sm">
                    <FileDown className="w-4 h-4 ml-2" />
                    تصدير PDF
                  </Button>
                  <Button onClick={printSchedule} variant="outline" size="sm">
                    <Printer className="w-4 h-4 ml-2" />
                    طباعة
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {medications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <p>لم يتم إضافة أي أدوية بعد.</p>
                    <p className="text-sm">أضف الأدوية باستخدام النموذج على اليمين.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {medications.map((med, index) => (
                      <div key={med.id} className="border rounded-lg p-4 bg-white">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg">
                            {index + 1}. {med.medication.tradeName}
                          </h3>
                          <Button
                            onClick={() => removeMedication(med.id)}
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="space-y-1 text-sm text-gray-600">
                          <p><strong>الاسم العلمي:</strong> {med.medication.genericName}</p>
                          <p><strong>الجرعة:</strong> {med.dosage}</p>
                          {med.timing.length > 0 && (
                            <p><strong>التوقيت:</strong> {med.timing.join(', ')}</p>
                          )}
                          {med.frequency && (
                            <p><strong>التكرار:</strong> {med.frequency}</p>
                          )}
                          {med.duration && (
                            <p><strong>المدة:</strong> {med.duration}</p>
                          )}
                          {med.mealInstructions && (
                            <p><strong>تعليمات الوجبة:</strong> {med.mealInstructions}</p>
                          )}
                          {med.specialInstructions && (
                            <p><strong>تعليمات خاصة:</strong> {med.specialInstructions}</p>
                          )}
                          {med.remarks && (
                            <p><strong>ملاحظات:</strong> {med.remarks}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;