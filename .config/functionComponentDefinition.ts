import {
  type RuleFix,
  type RuleFixer,
  type RuleFunction,
  merge,
} from '@eslint-react/kit';
import type { TSESTree } from '@typescript-eslint/types';

type RuleContext = Parameters<RuleFunction>[0];

/** Enforce arrow function definitions for function components. */
export function functionComponentDefinition(): RuleFunction {
  return (context, { collect, hint }) => {
    const { query, visitor } = collect.components(context, {
      hint:
        hint.component.Default &
        ~hint.component.DoNotIncludeFunctionDefinedAsObjectMethod,
    });

    return merge(visitor, {
      'Program:exit'(program) {
        for (const { node } of query.all(program)) {
          if (node.type === 'ArrowFunctionExpression') continue;

          context.report({
            message:
              'Function components must be defined with arrow functions.',
            node,
            suggest: [
              {
                desc: 'Convert to arrow function.',
                fix: buildFix(context, node),
              },
            ],
          });
        }
      },
    });
  };
}

/**
 * Suggests an arrow-function conversion where replacing the function node is
 * syntactically safe. Function declarations remain suggestions because changing
 * them to const declarations changes hoisting behavior.
 */
function buildFix(
  context: RuleContext,
  node: TSESTree.FunctionDeclaration | TSESTree.FunctionExpression,
) {
  return (fixer: RuleFixer): RuleFix | null => {
    const source = context.sourceCode;
    if (cannotConvert(context, node)) return null;

    const prefix = node.async ? 'async ' : '';
    const params = `(${node.params.map((param) => source.getText(param)).join(', ')})`;
    const returnType =
      node.returnType == null ? '' : source.getText(node.returnType);
    const body = source.getText(node.body);

    return buildReplacement(
      context,
      node,
      fixer,
      prefix,
      params,
      returnType,
      body,
    );
  };
}

function cannotConvert(
  context: RuleContext,
  node: TSESTree.FunctionDeclaration | TSESTree.FunctionExpression,
) {
  return (
    node.generator ||
    node.typeParameters != null ||
    (node.type === 'FunctionExpression' && node.id != null) ||
    node.params.some(
      (param) => param.type === 'Identifier' && param.name === 'this',
    ) ||
    context.sourceCode
      .getTokens(node.body)
      .some(({ value }) => value === 'this')
  );
}

function buildReplacement(
  context: RuleContext,
  node: TSESTree.FunctionDeclaration | TSESTree.FunctionExpression,
  fixer: RuleFixer,
  prefix: string,
  params: string,
  returnType: string,
  body: string,
): RuleFix | null {
  const source = context.sourceCode;

  if (node.type === 'FunctionDeclaration' && node.id != null) {
    if (node.parent.type === 'ExportDefaultDeclaration') return null;

    return fixer.replaceText(
      node,
      `const ${node.id.name} = ${prefix}${params}${returnType} => ${body};`,
    );
  }

  if (node.type === 'FunctionExpression') {
    if (node.parent.type === 'VariableDeclarator') {
      return fixer.replaceText(
        node,
        `${prefix}${params}${returnType} => ${body}`,
      );
    }

    if (node.parent.type === 'Property') {
      return fixer.replaceText(
        node.parent,
        `${source.getText(node.parent.key)}: ${prefix}${params}${returnType} => ${body}`,
      );
    }
  }

  return null;
}
