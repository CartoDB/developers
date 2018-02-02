#!/usr/bin/env python

"""
Pandoc filter to remove sourceCode from CodeBlocks.
"""

from pandocfilters import toJSONFilter, Str, walk, applyJSONFilters, attributes, get_extension, get_caption, get_value
import sys
import json

def source_code_remove(key, value, format, meta):
    if key == 'CodeBlock':
        if 'sourceCode' in value[0][1]:
            return value[0][1].remove('sourceCode')

if __name__ == "__main__":
    toJSONFilter(source_code_remove)
