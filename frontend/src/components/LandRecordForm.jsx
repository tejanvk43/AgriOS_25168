import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Plus, Trash2, Edit2, Save, X, CheckCircle } from 'lucide-react';

const LAND_TYPES = ['Wetland', 'Dryland', 'Irrigated', 'Garden', 'Orchard'];

const LandRecordForm = ({ onLandRecordsChange }) => {
    const { i18n } = useTranslation();
    const isHindi = i18n.language === 'hi';

    const [landRecords, setLandRecords] = useState([]);
    const [editingIndex, setEditingIndex] = useState(-1);
    const [currentRecord, setCurrentRecord] = useState({ state: '', district: '', mandal: '', village: '', surveyNumber: '', totalAcres: '', landType: 'Wetland', ownerName: '' });

    const labels = {
        title: isHindi ? 'भूमि रिकॉर्ड' : 'Land Records',
        subtitle: isHindi ? 'अपनी भूमि का विवरण जोड़ें' : 'Add your land details',
        state: isHindi ? 'राज्य' : 'State',
        district: isHindi ? 'जिला' : 'District',
        mandal: isHindi ? 'मंडल/तहसील' : 'Mandal/Tehsil',
        village: isHindi ? 'गाँव' : 'Village',
        surveyNumber: isHindi ? 'सर्वे नंबर' : 'Survey Number',
        totalAcres: isHindi ? 'कुल एकड़' : 'Total Acres',
        landType: isHindi ? 'भूमि का प्रकार' : 'Land Type',
        ownerName: isHindi ? 'मालिक का नाम' : 'Owner Name',
        addLand: isHindi ? 'भूमि जोड़ें' : 'Add Land Record',
        updateLand: isHindi ? 'भूमि अपडेट करें' : 'Update Land Record',
        cancel: isHindi ? 'रद्द करें' : 'Cancel',
        edit: isHindi ? 'संपादित करें' : 'Edit',
        delete: isHindi ? 'हटाएं' : 'Delete',
        noRecords: isHindi ? 'कोई भूमि रिकॉर्ड नहीं जोड़ा गया' : 'No records added yet',
        addAnother: isHindi ? '+ एक और भूमि जोड़ें' : '+ Add Another Land',
        enterState: isHindi ? 'राज्य दर्ज करें' : 'State',
        enterDistrict: isHindi ? 'जिला दर्ज करें' : 'District',
        enterMandal: isHindi ? 'मंडल दर्ज करें' : 'Mandal',
        enterVillage: isHindi ? 'गाँव दर्ज करें' : 'Village/Town',
        enterSurveyNumber: isHindi ? 'सर्वे नंबर दर्ज करें' : '123/A',
        enterAcres: isHindi ? 'एकड़ दर्ज करें' : '0.00',
        enterOwnerName: isHindi ? 'मालिक का नाम दर्ज करें' : 'Legal Owner Name',
        selectLandType: isHindi ? 'भूमि का प्रकार चुनें' : 'Select Type',
        required: isHindi ? 'सभी फ़ील्ड आवश्यक हैं' : 'All fields required'
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentRecord(prev => ({ ...prev, [name]: value }));
    };

    const validateRecord = () => {
        return Object.values(currentRecord).every(val => val.trim() !== '');
    };

    const handleAddOrUpdate = () => {
        if (!validateRecord()) { alert(labels.required); return; }
        let updatedRecords;
        if (editingIndex >= 0) {
            updatedRecords = [...landRecords];
            updatedRecords[editingIndex] = { ...currentRecord };
            setEditingIndex(-1);
        } else {
            updatedRecords = [...landRecords, { ...currentRecord }];
        }
        setLandRecords(updatedRecords);
        if (onLandRecordsChange) onLandRecordsChange(updatedRecords);
        setCurrentRecord({ state: '', district: '', mandal: '', village: '', surveyNumber: '', totalAcres: '', landType: 'Wetland', ownerName: '' });
    };

    const handleEdit = (index) => { setCurrentRecord({ ...landRecords[index] }); setEditingIndex(index); };
    const handleDelete = (index) => {
        const updatedRecords = landRecords.filter((_, i) => i !== index);
        setLandRecords(updatedRecords);
        if (onLandRecordsChange) onLandRecordsChange(updatedRecords);
    };
    const handleCancel = () => {
        setEditingIndex(-1);
        setCurrentRecord({ state: '', district: '', mandal: '', village: '', surveyNumber: '', totalAcres: '', landType: 'Wetland', ownerName: '' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-[#A1B9CD]/20 pb-4">
                <div className="w-12 h-12 bg-[#D38B28]/10 rounded-xl flex items-center justify-center border border-[#D38B28]/20">
                    <MapPin className="text-[#D38B28]" size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-[#382920] dark:text-[#F3F6F1]">{labels.title}</h3>
                    <p className="text-xs text-[#A1B9CD] uppercase tracking-wide font-bold">{labels.subtitle}</p>
                </div>
            </div>

            <div className="bg-[#382920]/5 dark:bg-black/20 rounded-3xl p-6 space-y-4 border border-[#A1B9CD]/10">
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { label: labels.state, name: 'state', type: 'text', placeholder: labels.enterState },
                        { label: labels.district, name: 'district', type: 'text', placeholder: labels.enterDistrict },
                    ].map((f, i) => (
                        <div key={i}>
                            <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-1.5 ml-1">{f.label}</label>
                            <input
                                type={f.type} name={f.name} value={currentRecord[f.name]} onChange={handleInputChange} placeholder={f.placeholder}
                                className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-black/40 border-0 focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-[#F3F6F1] font-bold placeholder-[#A1B9CD]/50"
                            />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {[
                        { label: labels.mandal, name: 'mandal', type: 'text', placeholder: labels.enterMandal },
                        { label: labels.village, name: 'village', type: 'text', placeholder: labels.enterVillage },
                    ].map((f, i) => (
                        <div key={i}>
                            <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-1.5 ml-1">{f.label}</label>
                            <input
                                type={f.type} name={f.name} value={currentRecord[f.name]} onChange={handleInputChange} placeholder={f.placeholder}
                                className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-black/40 border-0 focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-[#F3F6F1] font-bold placeholder-[#A1B9CD]/50"
                            />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {[
                        { label: labels.surveyNumber, name: 'surveyNumber', type: 'text', placeholder: labels.enterSurveyNumber },
                        { label: labels.totalAcres, name: 'totalAcres', type: 'number', placeholder: labels.enterAcres },
                    ].map((f, i) => (
                        <div key={i}>
                            <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-1.5 ml-1">{f.label}</label>
                            <input
                                type={f.type} name={f.name} value={currentRecord[f.name]} onChange={handleInputChange} placeholder={f.placeholder}
                                className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-black/40 border-0 focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-[#F3F6F1] font-bold placeholder-[#A1B9CD]/50"
                            />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-1.5 ml-1">{labels.landType}</label>
                        <select
                            name="landType" value={currentRecord.landType} onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-black/40 border-0 focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-[#F3F6F1] font-bold cursor-pointer appearance-none"
                        >
                            {LAND_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-[#A1B9CD] uppercase tracking-wider mb-1.5 ml-1">{labels.ownerName}</label>
                        <input
                            type="text" name="ownerName" value={currentRecord.ownerName} onChange={handleInputChange} placeholder={labels.enterOwnerName}
                            className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-black/40 border-0 focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-[#F3F6F1] font-bold placeholder-[#A1B9CD]/50"
                        />
                    </div>
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        onClick={handleAddOrUpdate}
                        className="flex-1 py-3 bg-[#D38B28] text-white rounded-xl hover:bg-[#B57522] transition font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#D38B28]/20 active:scale-95"
                    >
                        {editingIndex >= 0 ? <><Save size={18} /> {labels.updateLand}</> : <><Plus size={18} /> {labels.addLand}</>}
                    </button>
                    {editingIndex >= 0 && (
                        <button
                            onClick={handleCancel}
                            className="px-6 py-3 bg-[#382920]/10 text-[#382920] dark:text-[#A1B9CD] rounded-xl hover:bg-[#382920]/20 transition font-bold flex items-center justify-center gap-2"
                        >
                            <X size={18} /> {labels.cancel}
                        </button>
                    )}
                </div>
            </div>

            {landRecords.length > 0 ? (
                <div className="space-y-3">
                    <h4 className="font-bold text-[#A1B9CD] text-xs uppercase tracking-wider ml-1">
                        {isHindi ? 'जोड़े गए रिकॉर्ड' : 'Added Records'} ({landRecords.length})
                    </h4>
                    {landRecords.map((record, index) => (
                        <div key={index} className="bg-white/50 dark:bg-white/5 border border-[#A1B9CD]/20 rounded-2xl p-5 hover:border-[#D38B28]/40 transition-colors group">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h5 className="font-display font-bold text-[#382920] dark:text-[#F3F6F1] text-lg">{record.surveyNumber}</h5>
                                    <p className="text-xs text-[#A1B9CD] font-bold uppercase">{record.mandal}, {record.district}</p>
                                </div>
                                <span className="bg-[#D38B28]/10 text-[#D38B28] px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wide border border-[#D38B28]/20">
                                    {record.totalAcres} Acres
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-y-2 mb-4 text-sm text-[#382920]/70 dark:text-[#A1B9CD]">
                                <p><span className="opacity-50">Type:</span> <span className="font-bold">{record.landType}</span></p>
                                <p><span className="opacity-50">Owner:</span> <span className="font-bold">{record.ownerName}</span></p>
                            </div>

                            <div className="flex gap-2 pt-3 border-t border-[#A1B9CD]/10">
                                <button
                                    onClick={() => handleEdit(index)}
                                    className="flex-1 py-2 bg-[#382920]/5 dark:bg-white/10 text-[#382920] dark:text-white rounded-xl hover:bg-[#D38B28] hover:text-white transition text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                                >
                                    <Edit2 size={14} /> {labels.edit}
                                </button>
                                <button
                                    onClick={() => handleDelete(index)}
                                    className="flex-1 py-2 bg-[#382920]/5 dark:bg-white/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={14} /> {labels.delete}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-6 text-[#A1B9CD] text-sm italic opacity-60">
                    {labels.noRecords}
                </div>
            )}
        </div>
    );
};

export default LandRecordForm;
