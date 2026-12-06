// Loaded on demand from ItemDialog so FilePond and its plugins stay out of the main bundle.
import { FilePond, registerPlugin } from 'react-filepond';
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type';
import 'filepond/dist/filepond.min.css';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';

registerPlugin(FilePondPluginImagePreview, FilePondPluginFileValidateType);

// React 19 passes `ref` as a regular prop, so spreading props forwards it to FilePond.
export default function FilePondUploader(props) {
    return <FilePond {...props} />;
}
