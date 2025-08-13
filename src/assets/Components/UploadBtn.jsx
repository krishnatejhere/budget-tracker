import '../styles/UploadBtn.css'
import React, { useRef, useContext } from 'react';
import Papa from 'papaparse';
import { ExpenseContext } from './ExpenseContext'; // Adjust path if needed

const UploadBtn = () => {

    const fileInputRef = useRef(null);
    const { setExpenseData } = useContext(ExpenseContext);


    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            complete: (results) => {
                const rows = results.data;

                // Step 1: Extract metadata and income
                const month = rows[1][0]?.trim() || '';
                const year = rows[1][1]?.trim() || '';
                const income = parseFloat(rows[1][2]) || 0;

                // Step 2: Extract summary headers + both actual and estimated
                const summaryHeaders = rows[3];
                const actualValues = rows[4];
                const estimatedValues = rows[5];

                const parseSummaryRow = (values) => {
                    const obj = {};
                    for (let i = 0; i < summaryHeaders.length; i++) {
                        const key = summaryHeaders[i]?.replace(/\n/g, ' ').trim();
                        const value = parseFloat(values[i]);
                        if (key) obj[key] = isNaN(value) ? values[i] : value;
                    }
                    return obj;
                };

                const summary = {
                    actual: parseSummaryRow(actualValues),
                    estimated: parseSummaryRow(estimatedValues)
                };

                // Step 3: Detailed expenses (start at row 7)
                const detailStartIndex = 7;
                const detailedExpenses = [];
                for (let i = detailStartIndex; i < rows.length; i++) {
                    const [name, cost, category] = rows[i];
                    if (name && cost && category) {
                        detailedExpenses.push({
                            name: name.trim(),
                            cost: parseFloat(cost),
                            category: category.trim()
                        });
                    }
                }

                const finalData = {
                    metadata: { month, year, income },
                    summary,
                    detailedExpenses
                };

                setExpenseData(finalData);
                console.log("Parsed and stored data:", finalData);
            },
            skipEmptyLines: true,
            error: (err) => console.error("CSV parsing error:", err),
        });

    };


    const handleClick = () => {
        fileInputRef.current.click();
    };

    return(
        <>
            <button onClick={handleClick}id="upload-btn">
                +
            </button>
            <input
                type="file"
                accept=".csv"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
        </>
    )
}

export default UploadBtn