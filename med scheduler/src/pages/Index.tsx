import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, FileDown, Printer, Edit, ChevronUp, ChevronDown } from 'lucide-react';
import { getMedicationOptions, Medication } from '@/data/medications';
import { toast } from 'sonner';

interface MedicationEntry {
  id: string;
  medication: Medication;
  timing: string[];
  frequency: string;
  mealInstructions: string;
  specialInstructions: string;
  medicineImage?: string; // Base64 encoded image
}

const Index = () => {
  const [patientName, setPatientName] = useState('');
  const [medications, setMedications] = useState<MedicationEntry[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentMedication, setCurrentMedication] = useState<{
    selectedMed: Medication | null;
    timing: string[];
    frequency: string;
    mealInstructions: string;
    specialInstructions: string;
    medicineImage?: string;
  }>({
    selectedMed: null,
    timing: [],
    frequency: '',
    mealInstructions: '',
    specialInstructions: '',
    medicineImage: undefined
  });

  const medicationOptions = getMedicationOptions();
  const timingOptions = ['الصباح', 'الظهيرة', 'المساء', 'الليل'];
  const frequencyOptions = ['مرة واحدة يومياً', 'مرتان يومياً', 'ثلاث مرات يومياً', 'أربع مرات يومياً', 'عند الحاجة', 'أسبوعياً', 'يوم بعد يوم'];
  const mealOptions = ['قبل الوجبات', 'مع الوجبات', 'بعد الوجبات', 'على معدة فارغة', 'غير محدد'];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('حجم الصورة كبير جداً. يرجى اختيار صورة أصغر من 5 ميجابايت');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('يرجى اختيار ملف صورة صالح');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        setCurrentMedication(prev => ({
          ...prev,
          medicineImage: base64String
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setCurrentMedication(prev => ({
      ...prev,
      medicineImage: undefined
    }));
  };

  const handleTimingChange = (timing: string, checked: boolean) => {
    setCurrentMedication(prev => ({
      ...prev,
      timing: checked 
        ? [...prev.timing, timing]
        : prev.timing.filter(t => t !== timing)
    }));
  };

  const addMedication = () => {
    if (!currentMedication.selectedMed) {
      toast.error('يرجى اختيار دواء');
      return;
    }

    if (editingId) {
      updateMedication();
      return;
    }
    const newMedication: MedicationEntry = {
      id: Date.now().toString(),
      medication: currentMedication.selectedMed,
      timing: currentMedication.timing,
      frequency: currentMedication.frequency,
      mealInstructions: currentMedication.mealInstructions,
      specialInstructions: currentMedication.specialInstructions,
      medicineImage: currentMedication.medicineImage
    };

    setMedications(prev => [...prev, newMedication]);
    
    // Reset form
    setCurrentMedication({
      selectedMed: null,
      timing: [],
      frequency: '',
      mealInstructions: '',
      specialInstructions: '',
      medicineImage: undefined
    });

    toast.success('تم إضافة الدواء إلى الجدول');
  };

  const removeMedication = (id: string) => {
    setMedications(prev => prev.filter(med => med.id !== id));
    toast.success('تم حذف الدواء من الجدول');
  };

  const editMedication = (medication: MedicationEntry) => {
    setCurrentMedication({
      selectedMed: medication.medication,
      timing: medication.timing,
      frequency: medication.frequency,
      mealInstructions: medication.mealInstructions,
      specialInstructions: medication.specialInstructions,
      medicineImage: medication.medicineImage
    });
    setEditingId(medication.id);
  };

  const updateMedication = () => {
    if (!currentMedication.selectedMed || !editingId) {
      toast.error('يرجى اختيار دواء');
      return;
    }

    const updatedMedication: MedicationEntry = {
      id: editingId,
      medication: currentMedication.selectedMed,
      timing: currentMedication.timing,
      frequency: currentMedication.frequency,
      mealInstructions: currentMedication.mealInstructions,
      specialInstructions: currentMedication.specialInstructions,
      medicineImage: currentMedication.medicineImage
    };

    setMedications(prev => prev.map(med => 
      med.id === editingId ? updatedMedication : med
    ));

    // Reset form
    setCurrentMedication({
      selectedMed: null,
      timing: [],
      frequency: '',
      mealInstructions: '',
      specialInstructions: '',
      medicineImage: undefined
    });
    setEditingId(null);

    toast.success('تم تحديث الدواء بنجاح');
  };

  const cancelEdit = () => {
    setCurrentMedication({
      selectedMed: null,
      timing: [],
      frequency: '',
      mealInstructions: '',
      specialInstructions: '',
      medicineImage: undefined
    });
    setEditingId(null);
  };

  const moveUp = (index: number) => {
    if (index > 0) {
      const newMedications = [...medications];
      [newMedications[index], newMedications[index - 1]] = [newMedications[index - 1], newMedications[index]];
      setMedications(newMedications);
    }
  };

  const moveDown = (index: number) => {
    if (index < medications.length - 1) {
      const newMedications = [...medications];
      [newMedications[index], newMedications[index + 1]] = [newMedications[index + 1], newMedications[index]];
      setMedications(newMedications);
    }
  };
  const generatePDF = async () => {
    if (!patientName || medications.length === 0) {
      toast.error('يرجى إدخال اسم المريض وإضافة دواء واحد على الأقل');
      return;
    }

    try {
      // Create a hidden div with the table content
      const printDiv = document.createElement('div');
      printDiv.style.position = 'absolute';
      printDiv.style.left = '-9999px';
      printDiv.style.top = '0';
      printDiv.style.width = '210mm';
      printDiv.style.backgroundColor = 'white';
      printDiv.style.padding = '20px';
      printDiv.style.fontFamily = 'Arial, sans-serif';
      printDiv.style.direction = 'rtl';

      printDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px; background: linear-gradient(135deg, #2980b9, #3498db); color: white; padding: 20px; border-radius: 10px;">
          <h1 style="margin: 0; font-size: 28px;">جدول الأدوية</h1>
          <h2 style="margin: 5px 0 0 0; font-size: 16px;">Medication Schedule</h2>
        </div>
        
        <div style="margin-bottom: 30px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-right: 4px solid #3498db;">
          <div style="margin-bottom: 8px; font-size: 14px;"><strong>اسم المريض:</strong> ${patientName}</div>
          <div style="margin-bottom: 8px; font-size: 14px;"><strong>التاريخ:</strong> ${new Date().toLocaleDateString('ar-SA')}</div>
          <div style="font-size: 14px;"><strong>وقت الطباعة:</strong> ${new Date().toLocaleString('ar-SA')}</div>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 20px;">
          <thead>
            <tr style="background: linear-gradient(135deg, #3498db, #2980b9); color: white;">
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">م</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">صورة الدواء</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">اسم الدواء</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">التوقيت</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">التكرار</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">تعليمات الوجبة</th>
              <th style="padding: 12px 8px; text-align: center; font-weight: bold; border: 1px solid #ddd;">تعليمات خاصة</th>
            </tr>
          </thead>
          <tbody>
            ${medications.map((med, index) => `
              <tr style="${index % 2 === 0 ? 'background-color: #f8f9fa;' : ''}">
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;"><strong>${index + 1}</strong></td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;">
                  ${med.medicineImage ? `<img src="${med.medicineImage}" alt="صورة الدواء" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">` : '-'}
                </td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;"><strong>${med.medication.tradeName}</strong></td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;">${med.timing.join(', ') || '-'}</td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;">${med.frequency || '-'}</td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;">${med.mealInstructions || '-'}</td>
                <td style="padding: 10px 8px; border: 1px solid #ddd; text-align: center; vertical-align: top;">${med.specialInstructions || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div style="margin-top: 30px; text-align: center; font-size: 10px; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
          <div>تم إنشاء هذا الجدول بواسطة نظام إدارة الأدوية</div>
          <div>Generated by Medication Management System</div>
        </div>
      `;

      document.body.appendChild(printDiv);

      // Use html2canvas to capture the content as image
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(printDiv, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794, // A4 width in pixels at 96 DPI
        height: 1123 // A4 height in pixels at 96 DPI
      });

      // Remove the temporary div
      document.body.removeChild(printDiv);

      // Create PDF with the captured image
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF('p', 'mm', 'a4');
      
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // If content is longer than one page, we might need to split it
      if (imgHeight > 297) { // A4 height in mm
        // For now, just scale it to fit
        const scaledHeight = 297;
        doc.addImage(imgData, 'PNG', 0, 0, imgWidth, scaledHeight);
      } else {
        doc.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      }

      doc.save(`جدول_أدوية_${patientName.replace(/\s+/g, '_')}.pdf`);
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
                  <th>صورة الدواء</th>
                  <th>اسم الدواء</th>
                  <th>التوقيت</th>
                  <th>التكرار</th>
                  <th>تعليمات الوجبة</th>
                  <th>تعليمات خاصة</th>
                </tr>
              </thead>
              <tbody>
                ${medications.map((med, index) => `
                  <tr>
                    <td><strong>${index + 1}</strong></td>
                    <td>${med.medicineImage ? `<img src="${med.medicineImage}" alt="صورة الدواء" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">` : '-'}</td>
                    <td><strong>${med.medication.tradeName}</strong></td>
                    <td>${med.timing.join(', ') || '-'}</td>
                    <td>${med.frequency || '-'}</td>
                    <td>${med.mealInstructions || '-'}</td>
                    <td>${med.specialInstructions || '-'}</td>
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
    <div className="min-h-screen bg-white p-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pb-6 border-b border-gray-200">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            منشئ جدول الأدوية
          </h1>
          <p className="text-gray-600">
            نظام إدارة الأدوية الطبية
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Patient Information */}
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">معلومات المريض</h2>
              </div>
              <div className="p-6">
                <div>
                  <Label htmlFor="patientName" className="text-sm font-medium text-gray-700">
                    اسم المريض *
                  </Label>
                  <Input
                    id="patientName"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="أدخل اسم المريض"
                    className="mt-1 block w-full border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Medication Form */}
            <Card className="bg-white border border-gray-200 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">
                  {editingId ? 'تعديل الدواء' : 'إضافة دواء'}
                </h2>
              </div>
              <CardContent className="p-6 space-y-4">
                {/* Medication Selection */}
                <div>
                  <Label htmlFor="medication" className="text-sm font-medium text-gray-700">
                    الدواء *
                  </Label>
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
                    <SelectTrigger className="mt-1 border-gray-300 focus:ring-blue-500 focus:border-blue-500">
                      <SelectValue placeholder="اختر الدواء" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {medicationOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="text-right">
                          <div className="flex flex-col items-end">
                            <span className="font-medium">{option.medication.tradeName}</span>
                            <span className="text-sm text-gray-500">{option.medication.genericName}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="relative">
                  <Label htmlFor="medicineImage" className="text-gray-700 font-medium flex items-center">
                    <svg className="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    صورة الدواء (اختياري)
                  </Label>
                  <div className="mt-3">
                    {currentMedication.medicineImage ? (
                      <div className="space-y-3">
                        <div className="relative inline-block group">
                          <img 
                            src={currentMedication.medicineImage} 
                            alt="صورة الدواء" 
                            className="w-32 h-32 object-cover rounded-xl border-2 border-purple-200 shadow-lg transition-transform group-hover:scale-105"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm transition-all shadow-lg hover:shadow-xl"
                          >
                            ×
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 flex items-center">
                          <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          تم رفع الصورة بنجاح
                        </p>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-purple-300 rounded-xl p-6 text-center bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all cursor-pointer group">
                        <input
                          type="file"
                          id="medicineImage"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <label 
                          htmlFor="medicineImage" 
                          className="cursor-pointer flex flex-col items-center space-y-3 group-hover:scale-105 transition-transform"
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <Plus className="w-8 h-8 text-white" />
                          </div>
                          <div className="space-y-1">
                            <span className="text-base font-medium text-gray-700">انقر لرفع صورة الدواء</span>
                            <span className="text-sm text-gray-500 block">PNG, JPG حتى 5MB</span>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>
                </div>
                <div className="relative">
                  <Label className="text-gray-700 font-medium flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    التوقيت
                  </Label>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {timingOptions.map((timing) => (
                      <label key={timing} className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={currentMedication.timing.includes(timing)}
                          onChange={(e) => handleTimingChange(timing, e.target.checked)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">{timing}</span>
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


                <div className="flex space-x-3 space-x-reverse pt-4">
                  <Button 
                    onClick={addMedication} 
                    className="flex-1 btn-gradient-primary h-12 text-base font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    <Plus className="w-5 h-5 ml-2" />
                    {editingId ? 'تحديث الدواء' : 'إضافة دواء'}
                  </Button>
                  {editingId && (
                    <Button 
                      onClick={cancelEdit} 
                      variant="outline" 
                      className="flex-1 h-12 text-base font-medium border-2 hover:bg-gray-50 transition-all"
                    >
                      إلغاء
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Medication Schedule */}
          <div className="space-y-6">
            <Card className="bg-white border border-gray-200 rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900">جدول الأدوية</h2>
                <div className="flex space-x-2 space-x-reverse">
                  <Button 
                    onClick={generatePDF} 
                    variant="outline" 
                    size="sm"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <FileDown className="w-4 h-4 ml-2" />
                    تصدير PDF
                  </Button>
                  <Button 
                    onClick={printSchedule} 
                    variant="outline" 
                    size="sm"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <Printer className="w-4 h-4 ml-2" />
                    طباعة
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                {medications.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-gray-400 mb-3">
                      <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 mb-1">لا توجد أدوية</h3>
                    <p className="text-sm text-gray-500">أضف الأدوية باستخدام النموذج</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {medications.map((med, index) => (
                      <div key={med.id} className="medication-item rounded-xl p-6 transition-all duration-300 hover:shadow-lg">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-start space-x-4 space-x-reverse flex-1">
                            {med.medicineImage && (
                              <div className="relative group">
                                <img 
                                  src={med.medicineImage} 
                                  alt="صورة الدواء" 
                                  className="w-20 h-20 object-cover rounded-xl border-2 border-indigo-200 shadow-md flex-shrink-0 transition-transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-all"></div>
                              </div>
                            )}
                            <div className="flex-1">
                              <h3 className="text-base font-medium text-gray-900 mb-2">
                                {med.medication.tradeName}
                              </h3>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse">
                            {/* Reorder buttons */}
                            <div className="flex flex-col space-y-1 bg-gray-50 rounded-lg p-1">
                              <Button
                                onClick={() => moveUp(index)}
                                variant="ghost"
                                size="sm"
                                disabled={index === 0}
                                className="p-1 h-7 w-7 hover:bg-blue-100 disabled:opacity-30 transition-all"
                              >
                                <ChevronUp className="w-4 h-4 text-blue-600" />
                              </Button>
                              <Button
                                onClick={() => moveDown(index)}
                                variant="ghost"
                                size="sm"
                                disabled={index === medications.length - 1}
                                className="p-1 h-7 w-7 hover:bg-blue-100 disabled:opacity-30 transition-all"
                              >
                                <ChevronDown className="w-4 h-4 text-blue-600" />
                              </Button>
                            </div>
                            {/* Edit button */}
                            <Button
                              onClick={() => editMedication(med)}
                              variant="ghost"
                              size="sm"
                              className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 p-2 rounded-lg transition-all"
                            >
                              <Edit className="w-5 h-5" />
                            </Button>
                            {/* Delete button */}
                            <Button
                              onClick={() => removeMedication(med.id)}
                              variant="ghost"
                              size="sm"
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all"
                            >
                              <Trash2 className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          {med.timing.length > 0 && (
                            <div>
                              <span className="font-medium text-gray-700">التوقيت: </span>
                              <span className="text-gray-600">{med.timing.join(', ')}</span>
                            </div>
                          )}
                          
                          {med.frequency && (
                            <div>
                              <span className="font-medium text-gray-700">التكرار: </span>
                              <span className="text-gray-600">{med.frequency}</span>
                            </div>
                          )}
                          
                          {med.mealInstructions && (
                            <div>
                              <span className="font-medium text-gray-700">تعليمات الوجبة: </span>
                              <span className="text-gray-600">{med.mealInstructions}</span>
                            </div>
                          )}
                          
                          {med.specialInstructions && (
                            <div>
                              <span className="font-medium text-gray-700">تعليمات خاصة: </span>
                              <span className="text-gray-600">{med.specialInstructions}</span>
                            </div>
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