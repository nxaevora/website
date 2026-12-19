export type FeatureStatus = 'implemented' | 'experimental' | 'planned';

export interface Feature {
  title: string;
  detail?: string;
  status: FeatureStatus;
  homeTitle?: string;
  homeOrder?: number;
}

export const statusLabels: Record<FeatureStatus, string> = {
  implemented: 'Implemented',
  experimental: 'Experimental',
  planned: 'Planned',
};

export const features: Feature[] = [
  {
    title: 'Native NVN processing',
    detail: 'Bypasses the command stream built by the library. Complete, with bug fixes only.',
    status: 'implemented',
    homeTitle: 'Native NVN processing',
    homeOrder: 1,
  },
  {
    title: 'Accurate dynamic FPS patch',
    detail: 'In maintenance, with bug fixes only.',
    status: 'implemented',
    homeTitle: 'Dynamic FPS patch',
    homeOrder: 2,
  },
  {
    title: 'Native mouse camera',
    detail: 'In testing.',
    status: 'implemented',
    homeTitle: 'Mouse camera',
    homeOrder: 8,
  },
  {
    title: 'FXAA, SMAA and TAA anti-aliasing',
    status: 'implemented',
    homeTitle: 'FXAA, SMAA and TAA',
    homeOrder: 3,
  },
  {
    title: 'Bilinear and bicubic scaling',
    status: 'implemented',
    homeTitle: 'Bilinear and bicubic scaling',
    homeOrder: 4,
  },
  {
    title: 'Intel XeGTAO ambient occlusion',
    status: 'implemented',
    homeTitle: 'XeGTAO',
    homeOrder: 5,
  },
  {
    title: 'Subsurface scattering',
    status: 'implemented',
    homeTitle: 'Subsurface scattering',
    homeOrder: 7,
  },
  {
    title: 'Volumetric fog and volumetric lighting',
    status: 'implemented',
    homeTitle: 'Volumetric fog and lighting',
    homeOrder: 6,
  },
  {
    title: 'DLSS, FSR 3.1 and XeSS upscaling',
    detail: 'NXAevora does not include the DLSS, FSR or XeSS runtime files. The guides tell you how to add them.',
    status: 'experimental',
    homeTitle: 'DLSS, FSR 3.1 and XeSS',
    homeOrder: 1,
  },
  {
    title: 'Better Lighting System (BLS)',
    status: 'planned',
  },
  {
    title: 'Ray-traced shadows, RTGI and RTAO',
    status: 'planned',
    homeTitle: 'Ray tracing',
    homeOrder: 1,
  },
  {
    title: 'Adjustable LoD and draw distances',
    status: 'planned',
    homeTitle: 'Adjustable draw distances',
    homeOrder: 2,
  },
  {
    title: 'Larger Pokemon spawn distance',
    status: 'planned',
  },
  {
    title: 'Shadow settings',
    detail: 'Resolution, cascades, sharpness and draw distance.',
    status: 'planned',
  },
  {
    title: 'Better screen-space reflections',
    status: 'planned',
  },
  {
    title: 'Enhanced bloom',
    status: 'planned',
  },
  {
    title: 'HDR10',
    status: 'planned',
    homeTitle: 'HDR10',
    homeOrder: 3,
  },
  {
    title: 'Linux x64 and macOS',
    status: 'planned',
    homeTitle: 'Linux x64 and macOS',
    homeOrder: 4,
  },
];
