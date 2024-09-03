import { useReactToPrint } from 'react-to-print';
import PrintIcon from '@mui/icons-material/Print';
import { ComponentToPrint } from './ComponentToPrint';
import { useRef } from 'react';
import ExportButton from '../ExportButton';
// Create styles

// Create Document Component
const PrintComponent = () => {
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <>
      {/* button to trigger printing of target component */}
      <ExportButton title="Print" icon={<PrintIcon />} handleClick={handlePrint} disabled={false} />

      {/* component to be printed */}
      <div style={{ display: 'none' }}>
        <ComponentToPrint ref={componentRef} />
      </div>
    </>
  );
};

export default PrintComponent;
