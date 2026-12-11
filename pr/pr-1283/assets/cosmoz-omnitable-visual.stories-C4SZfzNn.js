import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Gt as t,Wt as n}from"./iframe-CuBRS-jm.js";import{X as r}from"./dist-ChEYg_AA.js";import{t as i}from"./cosmoz-omnitable-UM9KdO58.js";import{n as a,t as o}from"./data-Bh8FuB_z.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),t(),i(),a(),s={title:`Visual/CosmozOmnitable`,component:`cosmoz-omnitable`,parameters:{docs:{disable:!0}}},c=o.slice(0,8),l=()=>n`
        <cosmoz-omnitable-column
            name="company"
            title="Company"
            value-path="company"
            width="120px"
            mini="1"
        ></cosmoz-omnitable-column>
        <cosmoz-omnitable-column-autocomplete
            name="eyeColor"
            title="Eye color"
            value-path="eyeColor"
            width="120px"
            mini="2"
        ></cosmoz-omnitable-column-autocomplete>
        <cosmoz-omnitable-column-number
            name="age"
            title="Age"
            value-path="age"
            width="120px"
        ></cosmoz-omnitable-column-number>
        <cosmoz-omnitable-column
            name="balance"
            title="Balance"
            value-path="balance"
            width="120px"
        ></cosmoz-omnitable-column>
        <cosmoz-omnitable-column
            name="email"
            title="Email"
            value-path="email"
            priority="-1"
            width="200px"
        ></cosmoz-omnitable-column>
        <cosmoz-button slot="actions" size="sm">Export</cosmoz-button>
    `,u=()=>n`
    <cosmoz-omnitable .data=${c} style="width: 600px; height: 480px">
        ${l()}
    </cosmoz-omnitable>
`,d=()=>n`
    <cosmoz-omnitable
        hide-select-all
        .data=${c}
        style="width: 600px; height: 480px"
    >
        ${l()}
    </cosmoz-omnitable>
`,f=()=>n`
    <cosmoz-omnitable compact .data=${c} style="width: 600px; height: 480px">
        ${l()}
    </cosmoz-omnitable>
`,p=()=>n`
    <cosmoz-omnitable
        .miniBreakpoint=${2e3}
        .data=${c}
        style="width: 600px; height: 480px"
    >
        ${l()}
    </cosmoz-omnitable>
`,m=[`Hierarchy`,`HideSelectAll`,`Compact`,`Mini`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => html\`
    <cosmoz-omnitable .data=\${data} style="width: 600px; height: 480px">
        \${content()}
    </cosmoz-omnitable>
\``,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => html\`
    <cosmoz-omnitable
        hide-select-all
        .data=\${data}
        style="width: 600px; height: 480px"
    >
        \${content()}
    </cosmoz-omnitable>
\``,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => html\`
    <cosmoz-omnitable compact .data=\${data} style="width: 600px; height: 480px">
        \${content()}
    </cosmoz-omnitable>
\``,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => html\`
    <cosmoz-omnitable
        .miniBreakpoint=\${2000}
        .data=\${data}
        style="width: 600px; height: 480px"
    >
        \${content()}
    </cosmoz-omnitable>
\``,...p.parameters?.docs?.source}}}})))()}h();export{f as Compact,d as HideSelectAll,u as Hierarchy,p as Mini,m as __namedExportsOrder,s as default};