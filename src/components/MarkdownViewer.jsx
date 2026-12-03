import { MuiMarkdown, defaultOverrides } from 'mui-markdown';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

const headingOverrides = {
    ...defaultOverrides,
    h1: {
        component: Typography,
        props: { variant: 'h4', component: 'h1', gutterBottom: true },
    },
    h2: {
        component: Typography,
        props: { variant: 'h5', component: 'h2', gutterBottom: true },
    },
    h3: {
        component: Typography,
        props: { variant: 'h6', component: 'h3', gutterBottom: true },
    },
    h4: {
        component: Typography,
        props: { variant: 'subtitle1', component: 'h4', gutterBottom: true },
    },
    hr: {
        component: Divider,
        props: { sx: { my: 2 } },
    },
    code: {
        component: Typography,
        props: { variant: 'body2', component: 'code', gutterBottom: true, sx: { fontFamily: 'monospace', backgroundColor: 'lightgrey', padding: '2px 4px', borderRadius: '4px' } },
    },
    pre: {
        component: Typography,
        props: { variant: 'body2', component: 'pre', gutterBottom: true, sx: { fontFamily: 'monospace', backgroundColor: 'lightgrey', padding: '8px', borderRadius: '4px' } },
    },
    quote: {
        component: Typography,
        props: { variant: 'body2', component: 'blockquote', gutterBottom: true, sx: { borderLeft: '4px solid lightgrey', paddingLeft: '8px', margin: '8px 0' } },
    },
};

export function MarkdownViewer({ content }) {
    return <MuiMarkdown overrides={headingOverrides}>{content}</MuiMarkdown>;
}
