<!--
SPDX-FileCopyrightText: 2026 cpcMomentum
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcAppNavigationItem v-if="url" ref="item" :name="t('rechnungswerk', 'Quellcode (AGPL)')" :href="url">
		<template #icon>
			<SourceRepositoryIcon :size="20" />
		</template>
	</NcAppNavigationItem>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { translate as t } from '@nextcloud/l10n'
import NcAppNavigationItem from '@nextcloud/vue/components/NcAppNavigationItem'
import SourceRepositoryIcon from 'vue-material-design-icons/SourceRepository.vue'
import { werkplusLinks } from '@/werkplusLinks'

const url = werkplusLinks().source
const item = ref<InstanceType<typeof NcAppNavigationItem> | null>(null)

onMounted(() => {
	item.value?.$el?.querySelector('a')?.setAttribute('rel', 'noopener noreferrer')
})
</script>
