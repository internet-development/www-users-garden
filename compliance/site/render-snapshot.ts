import type { DeployStatus } from '@root/compliance/site/types';

export const DEPLOY_SNAPSHOT_CAPTURED_AT = '2026-12-11T09:52:42Z';

export const RENDER_MEMBERSHIP_CHECKED_AT: string | null = '2026-12-11T09:52:42Z';

export const RENDER_MEMBERSHIP_SNAPSHOT: Record<string, boolean | null> = {
  '3b1bda59-6474-4cb4-9883-63772d575992': false,
  '729f61e8-085e-4954-b5e6-06047a8cb029': false,
  'b8abafa4-6c7b-4e6c-9db2-ab146ecfaaad': false,
  'fa784f8d-5410-4f51-8dd1-4c6afb7d22a1': false,
};

export const DEPLOY_SNAPSHOT: Record<string, DeployStatus> = {
  'internet-apis': {
    service: { name: 'internet-apis', label: 'INTDEV API', url: 'https://api.internet.dev', provider: 'render', type: 'web_service', region: 'oregon', branch: 'main', auto_deploy: true, auto_deploy_trigger: 'commit', suspended: false },
    state: 'operational',
    live_deploy_id: 'dep-dcdn5sbtqb8s739f4sr0',
    fetched_at: '2026-12-11T09:52:42Z',
    deploys: [
      { id: 'dep-dcdn5sbtqb8s739f4sr0', status: 'live', trigger: 'new_commit', commit: { id: null, short_id: 'c221b52', message: '2.1.5' }, created_at: '2026-12-11T03:50:09.503385Z', started_at: '2026-12-11T03:50:09.470562Z', finished_at: '2026-12-11T03:53:25.904539Z', duration_seconds: 196 },
      { id: 'dep-dcdjrcjtqb8s739b33p0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'f6093a4', message: '2.1.3' }, created_at: '2026-12-11T00:02:58.659603Z', started_at: '2026-12-11T00:02:58.632757Z', finished_at: '2026-12-11T00:07:01.971576Z', duration_seconds: 243 },
      { id: 'dep-dc89nom0tbcc73f93qvg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '9f09db3', message: '2.1.2' }, created_at: '2026-12-02T22:29:55.079157Z', started_at: '2026-12-02T22:29:55.048649Z', finished_at: '2026-12-02T22:33:58.941972Z', duration_seconds: 244 },
      { id: 'dep-dbu2sloae00c73a6o1e0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '9dc7140', message: '2.1.0' }, created_at: '2026-11-17T10:37:11.192933Z', started_at: '2026-11-17T10:37:11.164472Z', finished_at: '2026-11-17T10:40:54.762889Z', duration_seconds: 224 },
      { id: 'dep-dbpvotg473hc73cao9pg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'd2fffc1', message: 'fix(office): protect desk holders and upgrade earlier schemas' }, created_at: '2026-11-11T05:26:14.846392Z', started_at: '2026-11-11T05:26:14.817349Z', finished_at: '2026-11-11T05:30:16.917373Z', duration_seconds: 242 },
      { id: 'dep-dbmos17f3r2c73al20o0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '5597ae8', message: '2.0.34' }, created_at: '2026-11-06T08:21:24.209924Z', started_at: '2026-11-06T08:21:24.177831Z', finished_at: '2026-11-06T08:25:05.894019Z', duration_seconds: 222 },
      { id: 'dep-dbmo2b5ckfvc738qu1gg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '808a29d', message: '2.0.33' }, created_at: '2026-11-06T07:26:36.330184Z', started_at: '2026-11-06T07:26:36.298205Z', finished_at: '2026-11-06T07:30:30.284698Z', duration_seconds: 234 },
      { id: 'dep-dbmm1vfavr4c738th55g', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'c829230', message: '2.0.32' }, created_at: '2026-11-06T05:09:17.23944Z', started_at: '2026-11-06T05:09:17.21348Z', finished_at: '2026-11-06T05:13:18.216466Z', duration_seconds: 241 },
      { id: 'dep-dbm2ehbbc2fs73am3a2g', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'abd4654', message: '@jimmylee/2-0-29' }, created_at: '2026-11-05T06:50:45.740663Z', started_at: '2026-11-05T06:50:45.712682Z', finished_at: '2026-11-05T06:55:37.044002Z', duration_seconds: 291 },
      { id: 'dep-dbltokcs728c73f4ncgg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'a14109f', message: '2.0.27' }, created_at: '2026-11-05T01:30:57.850789Z', started_at: '2026-11-05T01:30:57.822106Z', finished_at: '2026-11-05T01:35:01.01231Z', duration_seconds: 243 },
    ],
  },
  'www-users-garden': {
    service: { name: 'www-users-garden', label: 'Users Garden', url: 'https://users.garden', provider: 'render', type: 'web_service', region: 'ohio', branch: 'main', auto_deploy: true, auto_deploy_trigger: 'commit', suspended: false },
    state: 'operational',
    live_deploy_id: 'dep-dc8qr1m0tbcc73ec5j6g',
    fetched_at: '2026-12-11T09:52:42Z',
    deploys: [
      { id: 'dep-dc8qr1m0tbcc73ec5j6g', status: 'live', trigger: 'new_commit', commit: { id: null, short_id: 'f2ba144', message: '1.1.26' }, created_at: '2026-12-03T17:57:26.705566Z', started_at: '2026-12-03T17:57:26.672551Z', finished_at: '2026-12-03T17:58:42.420143Z', duration_seconds: 76 },
      { id: 'dep-dbuf8pbbc2fs73aa1gpg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '06be244', message: '1.1.25' }, created_at: '2026-11-18T00:42:13.696643Z', started_at: '2026-11-18T00:42:13.665628Z', finished_at: '2026-11-18T00:43:08.758714Z', duration_seconds: 55 },
      { id: 'dep-dbu18brm8hqs73fd8mt0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'dd4922e', message: '1.1.24' }, created_at: '2026-11-17T08:45:35.612928Z', started_at: '2026-11-17T08:45:35.582344Z', finished_at: '2026-11-17T08:46:49.911288Z', duration_seconds: 74 },
      { id: 'dep-dbq8nve7bikc73ai9ps0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'b3ee3f2', message: '1.1.22' }, created_at: '2026-11-11T15:38:37.103458Z', started_at: '2026-11-11T15:38:37.07287Z', finished_at: '2026-11-11T15:39:43.354713Z', duration_seconds: 66 },
      { id: 'dep-dbq0725g1s2s739atrk0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'f824664', message: 'Merge pull request #4 from internet-development/caidanw/office-floor-plan' }, created_at: '2026-11-11T05:56:24.673417Z', started_at: '2026-11-11T05:56:24.643339Z', finished_at: '2026-11-11T05:57:33.906414Z', duration_seconds: 69 },
      { id: 'dep-dbmoum6c6qcc73bbsecg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'dae5c7a', message: '1.1.21' }, created_at: '2026-11-06T08:27:05.055463Z', started_at: '2026-11-06T08:27:05.025453Z', finished_at: '2026-11-06T08:28:11.041837Z', duration_seconds: 66 },
      { id: 'dep-dbmo2mon74is73b9g4ug', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'c707375', message: '1.1.20' }, created_at: '2026-11-06T07:27:23.445007Z', started_at: '2026-11-06T07:27:23.421274Z', finished_at: '2026-11-06T07:28:37.317613Z', duration_seconds: 74 },
      { id: 'dep-dbmm2enf3r2c73ai8urg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'f7b0de1', message: '1.1.19' }, created_at: '2026-11-06T05:10:18.821239Z', started_at: '2026-11-06T05:10:18.790151Z', finished_at: '2026-11-06T05:11:37.39471Z', duration_seconds: 79 },
      { id: 'dep-dbm2flrm8hqs73cn6tb0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'a9980d2', message: '1.1.18' }, created_at: '2026-11-05T06:53:11.115572Z', started_at: '2026-11-05T06:53:11.087695Z', finished_at: '2026-11-05T06:54:07.874088Z', duration_seconds: 57 },
      { id: 'dep-dbltpjks728c73f4oipg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '07de870', message: '1.1.17' }, created_at: '2026-11-05T01:33:02.171227Z', started_at: '2026-11-05T01:33:02.147149Z', finished_at: '2026-11-05T01:33:58.582908Z', duration_seconds: 56 },
    ],
  },
  'terminalgraph': {
    service: { name: 'terminalgraph', label: 'Terminal Graph', url: 'https://terminalgraph.com', provider: 'render', type: 'web_service', region: 'oregon', branch: 'main', auto_deploy: true, auto_deploy_trigger: 'commit', suspended: false },
    state: 'operational',
    live_deploy_id: 'dep-dc2vrpl9fdbs738fhj90',
    fetched_at: '2026-12-11T09:52:42Z',
    deploys: [
      { id: 'dep-dc2vrpl9fdbs738fhj90', status: 'live', trigger: 'new_commit', commit: { id: null, short_id: '4b7d114', message: 'chore(release): update beta appcast for v0.17.0-beta' }, created_at: '2026-11-24T21:13:10.439553Z', started_at: '2026-11-24T21:13:10.40724Z', finished_at: '2026-11-24T21:14:08.670617Z', duration_seconds: 58 },
      { id: 'dep-db456fjbc2fs73bdi7ag', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'c736a16', message: 'chore(release): update beta appcast for v0.16.0-beta' }, created_at: '2026-10-09T02:36:46.809088Z', started_at: '2026-10-09T02:36:46.781831Z', finished_at: '2026-10-09T02:37:57.311141Z', duration_seconds: 71 },
      { id: 'dep-db3f2hbl550s73aemk5g', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '1398546', message: 'chore(release): update beta appcast for v0.15.0-beta' }, created_at: '2026-10-08T01:26:29.372272Z', started_at: '2026-10-08T01:26:29.341818Z', finished_at: '2026-10-08T01:27:38.93284Z', duration_seconds: 70 },
      { id: 'dep-dadnnfh7lnhs73e75ufg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '71b4cf8', message: 'chore(release): update beta appcast for v0.14.4-beta' }, created_at: '2026-09-05T02:17:34.282839Z', started_at: '2026-09-05T02:17:34.256476Z', finished_at: '2026-09-05T02:18:43.554886Z', duration_seconds: 69 },
      { id: 'dep-da73khflk1mc73eaps30', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'a74455d', message: 'chore(release): update beta appcast for v0.14.3-beta' }, created_at: '2026-08-26T00:58:45.632761Z', started_at: '2026-08-26T00:58:45.581972Z', finished_at: '2026-08-26T00:59:56.088279Z', duration_seconds: 71 },
      { id: 'dep-da6f6hjbc2fs73cib80g', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'b3dbe66', message: 'chore(release): update beta appcast for v0.14.2-beta' }, created_at: '2026-08-25T01:43:34.436738Z', started_at: '2026-08-25T01:43:34.388194Z', finished_at: '2026-08-25T01:44:44.069872Z', duration_seconds: 70 },
      { id: 'dep-da4bkjcs728c73fggab0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '524c9e4', message: 'feat: add pricing and features routes' }, created_at: '2026-08-21T20:51:25.559351Z', started_at: '2026-08-21T20:51:25.523319Z', finished_at: '2026-08-21T20:52:44.556028Z', duration_seconds: 79 },
      { id: 'dep-da4b7ohsrm7s73dm1c40', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '080fc85', message: 'feat: publish developer resource index' }, created_at: '2026-08-21T20:24:02.182622Z', started_at: '2026-08-21T20:24:02.141026Z', finished_at: '2026-08-21T20:25:11.433829Z', duration_seconds: 69 },
      { id: 'dep-da4b10ss728c73bagr00', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'fcc3f4f', message: 'feat: add agent-friendly site responses' }, created_at: '2026-08-21T20:09:39.770156Z', started_at: '2026-08-21T20:09:39.726838Z', finished_at: '2026-08-21T20:10:50.902612Z', duration_seconds: 71 },
      { id: 'dep-da12oqp5efls73dooto0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'f559774', message: 'chore(release): update beta appcast for v0.14.1-beta' }, created_at: '2026-08-16T21:32:27.616432Z', started_at: '2026-08-16T21:32:27.576636Z', finished_at: '2026-08-16T21:33:38.980561Z', duration_seconds: 71 },
    ],
  },
  'www-internet-v3': {
    service: { name: 'www-internet-v3', label: 'INTDEV', url: 'https://internet.dev', provider: 'render', type: 'web_service', region: 'ohio', branch: 'main', auto_deploy: true, auto_deploy_trigger: 'commit', suspended: false },
    state: 'operational',
    live_deploy_id: 'dep-dccfdd3rjlhs73fsbjj0',
    fetched_at: '2026-12-11T09:52:42Z',
    deploys: [
      { id: 'dep-dccfdd3rjlhs73fsbjj0', status: 'live', trigger: 'new_commit', commit: { id: null, short_id: 'acefcc6', message: 'Merge pull request #6 from internet-development/solsahar/timeline-aws-invoice' }, created_at: '2026-12-09T06:35:32.159661Z', started_at: '2026-12-09T06:35:32.135118Z', finished_at: '2026-12-09T06:36:37.788135Z', duration_seconds: 66 },
      { id: 'dep-dc8qqtu7bikc73b57ugg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'fb68979', message: '0.0.44' }, created_at: '2026-12-03T17:57:11.867739Z', started_at: '2026-12-03T17:57:11.844814Z', finished_at: '2026-12-03T17:58:13.707364Z', duration_seconds: 62 },
      { id: 'dep-dbu2rigae00c73a6mefg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'db8e8e7', message: '0.0.43' }, created_at: '2026-11-17T10:34:50.254172Z', started_at: '2026-11-17T10:34:50.232662Z', finished_at: '2026-11-17T10:35:51.183117Z', duration_seconds: 61 },
      { id: 'dep-dbu1nih42hec73duvv10', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '0fa4a53', message: '0.0.42' }, created_at: '2026-11-17T09:18:02.335279Z', started_at: '2026-11-17T09:18:02.306291Z', finished_at: '2026-11-17T09:19:09.230362Z', duration_seconds: 67 },
      { id: 'dep-dbmouf8u01pc739bncs0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'd427cbf', message: '0.0.41' }, created_at: '2026-11-06T08:26:37.524377Z', started_at: '2026-11-06T08:26:37.499886Z', finished_at: '2026-11-06T08:27:44.001421Z', duration_seconds: 67 },
      { id: 'dep-dbmo2jou01pc739ar0f0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '8e99067', message: '0.0.40' }, created_at: '2026-11-06T07:27:11.086472Z', started_at: '2026-11-06T07:27:11.06282Z', finished_at: '2026-11-06T07:28:24.673286Z', duration_seconds: 74 },
      { id: 'dep-dbmm2evf3r2c73ai8uv0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'c7ea987', message: '0.0.39' }, created_at: '2026-11-06T05:10:19.535237Z', started_at: '2026-11-06T05:10:19.505148Z', finished_at: '2026-11-06T05:11:48.014157Z', duration_seconds: 89 },
      { id: 'dep-dbm2fljncjis738nn2eg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'd631d87', message: '0.0.38' }, created_at: '2026-11-05T06:53:10.385699Z', started_at: '2026-11-05T06:53:10.358938Z', finished_at: '2026-11-05T06:54:14.661068Z', duration_seconds: 64 },
      { id: 'dep-dbltpcfb9u1s7386jlo0', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: 'fa39472', message: '0.0.37' }, created_at: '2026-11-05T01:32:33.68906Z', started_at: '2026-11-05T01:32:33.663408Z', finished_at: '2026-11-05T01:33:32.867625Z', duration_seconds: 59 },
      { id: 'dep-dblsi73bc2fs7395difg', status: 'deactivated', trigger: 'new_commit', commit: { id: null, short_id: '735b96c', message: '0.0.36' }, created_at: '2026-11-05T00:09:00.505854Z', started_at: '2026-11-05T00:09:00.479163Z', finished_at: '2026-11-05T00:10:09.736192Z', duration_seconds: 69 },
    ],
  },
};
