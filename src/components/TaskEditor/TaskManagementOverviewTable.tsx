import { ReactNode, useMemo, useState } from 'react';

import { useQuery } from '@apollo/client';
import { GraphQLErrorHandler } from '../GraphQLErrorHandler';
import { Box, Button, Checkbox, Tooltip } from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridPaginationModel,
  GridRenderCellParams,
} from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DifficultyTag from '../Tasks/DifficultyTag';
import { TaskDifficulty } from '../../types';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import BoxLoader from '../BoxLoader';
import {
  GET_TASKS,
  Task,
  TasksData,
  TasksVars,
} from './TaskManagementOverview.graphql';

interface TaskManagementOverviewTableProps {
  languageId: string;
}

export function TaskManagementOverviewTable({
  languageId,
}: TaskManagementOverviewTableProps): ReactNode {
  const { t } = useTranslation();
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    pageSize: 10,
    page: 0,
  });

  const { data, loading, error } = useQuery<TasksData, TasksVars>(GET_TASKS, {
    variables: { languageId },
  });

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'active',
        headerName: t('management.tasks.table.active'),
        flex: 0.125,
        filterable: false,
        renderCell: (params: GridRenderCellParams<Task>) => (
          <Tooltip
            title={
              params.row.active
                ? t('management.tasks.table.active')
                : t('management.tasks.table.inactive')
            }
          >
            <span>
              <Checkbox
                checked={params.row.active}
                tabIndex={-1}
                disableRipple
                slotProps={{
                  input: {
                    'aria-readonly': true,
                    'aria-label': params.row.active
                      ? t('management.tasks.table.active')
                      : t('management.tasks.table.inactive'),
                  },
                }}
                sx={{
                  cursor: 'default',
                  '& .MuiSvgIcon-root': {
                    color: params.row.active
                      ? 'primary.main'
                      : 'action.disabled',
                  },
                }}
              />
            </span>
          </Tooltip>
        ),
      },
      {
        field: 'difficulty',
        headerName: t('management.tasks.table.difficulty'),
        flex: 0.25,
        renderCell: (params: GridRenderCellParams<Task>): ReactNode => {
          return <DifficultyTag difficulty={params.value as TaskDifficulty} />;
        },
      },
      {
        field: 'name',
        headerName: t('management.tasks.table.name'),
        flex: 1,
        renderCell: (params: GridRenderCellParams<Task>): ReactNode => {
          return <>{params.value as string}</>;
        },
      },
      {
        field: 'edit',
        headerName: '',
        flex: 0.3,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params: GridRenderCellParams<Task>) => (
          <Link
            to={`/p/tasks/-/${params.row.id}`}
            style={{ textDecoration: 'none' }}
          >
            <Button variant='outlined' size='small' startIcon={<EditIcon />}>
              {t('management.tasks.table.edit')}
            </Button>
          </Link>
        ),
      },
    ],
    [t],
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyItems: 'center',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        <BoxLoader />
      </Box>
    );
  }

  if (error) {
    return <GraphQLErrorHandler error={error} />;
  }

  return (
    <>
      <DataGrid
        rows={data?.tasks}
        columns={columns}
        getRowId={(row: { id: string }) => {
          return row.id;
        }}
        paginationModel={paginationModel}
        onPaginationModelChange={(newModel) => {
          setPaginationModel(newModel);
        }}
        pageSizeOptions={[5, 10, 20]}
        disableRowSelectionOnClick
      />
    </>
  );
}
