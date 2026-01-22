import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const RequestTable = ({ requests, onApprove, onReject, onViewDetails }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const formatSubmissionDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Employé
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Type de congé
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Dates
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Durée
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Soumis le
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
              Statut
            </th>
            <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {requests?.map((request) => (
            <tr
              key={request?.id}
              className="border-b border-border hover:bg-muted/50 transition-smooth"
            >
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">
                      {request?.employeeName?.split(' ')?.map(n => n?.[0])?.join('')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {request?.employeeName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {request?.employeeEmail}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                  <Icon name="Tag" size={12} />
                  {request?.leaveType}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-foreground whitespace-nowrap">
                    {formatDate(request?.startDate)}
                  </span>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    au {formatDate(request?.endDate)}
                  </span>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {calculateDuration(request?.startDate, request?.endDate)} jour(s)
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {formatSubmissionDate(request?.submittedAt)}
                </span>
              </td>
              <td className="py-4 px-4">
                <StatusIndicator status={request?.status} size="sm" />
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewDetails(request)}
                    iconName="Eye"
                    className="text-muted-foreground hover:text-foreground"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onReject(request)}
                    iconName="X"
                    className="text-error hover:bg-error/10"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onApprove(request)}
                    iconName="Check"
                    className="text-success hover:bg-success/10"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestTable;