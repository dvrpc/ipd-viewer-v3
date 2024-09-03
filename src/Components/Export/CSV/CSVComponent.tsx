import { useAppSelector } from '../../../redux/hooks';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';
import { IpdTractData } from '../../../types';
import ExportButton from '../ExportButton';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { downloadCSV } from './utils';

function CSVComponent() {
  const geoid = useAppSelector((state) => state.data.selectedId);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const tractData = useAppSelector((state) => state.data.selectedTractData);

  const { data, isFetching } = useGetBoundaryTractDataQuery(geoid);

  const handleClick = () => {
    let dataToExport: IpdTractData[] = [];
    if (selectedLayer === 'tract') {
      dataToExport = [tractData];
    } else if (data) {
      dataToExport = Array.from(data).sort((a, b) => parseFloat(a.name) - parseFloat(b.name));
    }
    downloadCSV(dataToExport, geoid);
  };

  return (
    <ExportButton title="Export to CSV" icon={<FileDownloadIcon />} handleClick={handleClick} disabled={isFetching} />
  );
}

export default CSVComponent;
