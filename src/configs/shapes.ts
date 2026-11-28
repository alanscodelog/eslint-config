import type { Linter } from "eslint"
import type { ResolvedOptions } from "../options.js"

export function shapes(opts: ResolvedOptions): Linter.Config[] {
	const out: Linter.Config[] = []
	out.push(
		{
			name: "alan/stories",
			files: opts.globs.stories,
			rules: {
				"@typescript-eslint/explicit-function-return-type": "off"
			}
		},
		{
			name: "alan/tests",
			files: opts.globs.test,
			rules: {
				"no-console": "off",
				"@typescript-eslint/explicit-function-return-type": "off",
				"@typescript-eslint/no-unused-expressions": "error",
				"unused-imports/no-unused-vars": "off"
			}
		}
	)
	return out
}
