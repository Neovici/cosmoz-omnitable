import cfg from '@neovici/cfg/web/test-runner.mjs';

export default {
	...cfg,
	browsers: [cfg.browsers[0]],
	// the cfg glob matches a single directory level, so test/integration/ needs its own entry
	files: [...cfg.files, 'test/integration/*.test.(j|t)s'],
};
